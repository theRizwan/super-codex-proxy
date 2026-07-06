import { BaseExecutor } from "./base.js";
import { PROVIDERS } from "../config/providers.js";
import { SSE_DONE, SSE_HEADERS_NO_BUFFER } from "../utils/sseConstants.js";
import { sseChunk } from "../utils/sse.js";
import { proxyAwareFetch } from "../utils/proxyFetch.js";

const HOTBOT_CHAT_URL = "https://www.hotbot.com/api/chat";
const HOTBOT_USER_AGENT = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/136.0.0.0 Safari/537.36";

function buildCookieHeader(cookies) {
  if (typeof cookies === "string") return cookies;
  if (typeof cookies === "object" && cookies !== null) {
    return Object.entries(cookies).map(([k, v]) => `${k}=${v}`).join("; ");
  }
  return "";
}

function parseOpenAIMessages(messages) {
  const extracted = [];
  for (const msg of messages) {
    let role = String(msg.role || "user");
    if (role === "developer") role = "system";
    let content = "";
    if (typeof msg.content === "string") {
      content = msg.content;
    } else if (Array.isArray(msg.content)) {
      content = msg.content.filter((c) => c.type === "text").map((c) => String(c.text || "")).join(" ");
    }
    content = content.trim();
    if (!content) continue;
    extracted.push({ role, content });
  }
  if (extracted.length === 0) extracted.push({ role: "user", content: "hello" });
  return extracted;
}

async function* readHotbotSSE(body, signal) {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  try {
    while (true) {
      if (signal?.aborted) return;
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      while (true) {
        const idx = buffer.indexOf("\n");
        if (idx < 0) break;
        const line = buffer.slice(0, idx).trim();
        buffer = buffer.slice(idx + 1);
        if (!line) continue;
        if (line.startsWith("data: ")) {
          const data = line.slice(6);
          if (data === "[DONE]") {
            yield { done: true };
            return;
          }
          try {
            yield JSON.parse(data);
          } catch { }
        } else if (line.startsWith("data:")) {
          const data = line.slice(5);
          if (data === "[DONE]") {
            yield { done: true };
            return;
          }
          try {
            yield JSON.parse(data);
          } catch { }
        }
      }
    }
  } finally {
    reader.releaseLock();
  }
  yield { done: true };
}

export class HotbotExecutor extends BaseExecutor {
  constructor() {
    super("hotbot", PROVIDERS.hotbot);
  }

  buildUrl(model, stream, urlIndex = 0, credentials = null) {
    return HOTBOT_CHAT_URL;
  }

  buildHeaders(credentials, stream = true) {
    const cookies = credentials?.providerSpecificData?.cookies || credentials?.apiKey || "";
    const headers = {
      "Content-Type": "application/json",
      "User-Agent": HOTBOT_USER_AGENT,
      "Accept": "text/event-stream",
      "Origin": "https://www.hotbot.com",
      "Referer": "https://www.hotbot.com/",
      "Sec-Fetch-Site": "same-origin",
      "Sec-Fetch-Mode": "cors",
      "Sec-Fetch-Dest": "empty",
    };
    const cookieStr = buildCookieHeader(cookies);
    if (cookieStr) headers["Cookie"] = cookieStr;
    return headers;
  }

  transformRequest(model, body, stream, credentials) {
    const messages = parseOpenAIMessages(body.messages || []);
    const hotbotModel = model || "gpt-5";
    return {
      messages,
      model: hotbotModel,
      camp: false,
    };
  }

  async execute({ model, body, stream, credentials, signal, log, proxyOptions = null }) {
    const url = this.buildUrl(model, stream, 0, credentials);
    const hotbotBody = this.transformRequest(model, body, stream, credentials);
    const headers = this.buildHeaders(credentials, stream);
    const bodyStr = JSON.stringify(hotbotBody);

    log?.debug?.("FETCH", `HOTBOT → ${url} | model=${hotbotBody.model} | body=${bodyStr.length}B`);

    const response = await proxyAwareFetch(url, {
      method: "POST",
      headers,
      body: bodyStr,
      signal,
    }, proxyOptions);

    if (!response.ok) {
      const errText = await response.text().catch(() => "");
      log?.error?.("FETCH", `HOTBOT error ${response.status}: ${errText}`);
      const parsed = this.parseError(response, errText);
      return new Response(JSON.stringify({
        error: { message: parsed.message, type: "upstream_error", code: response.status },
      }), { status: response.status, headers: { "Content-Type": "application/json" } });
    }

    const contentType = response.headers.get("content-type") || "";
    if (stream && (contentType.includes("text/event-stream") || contentType.includes("text/plain") || !contentType)) {
      return this.handleStreamingResponse(response, model, stream, credentials, signal, log, proxyOptions);
    }

    const text = await response.text();
    return new Response(text, {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }

  async handleStreamingResponse(response, model, stream, credentials, signal, log, proxyOptions) {
    const cid = `chatcmpl-${Date.now()}`;
    const created = Math.floor(Date.now() / 1000);
    const encoder = new TextEncoder();

    return new Response(
      new ReadableStream({
        async start(controller) {
          try {
            controller.enqueue(encoder.encode(sseChunk({
              id: cid, object: "chat.completion.chunk", created, model,
              choices: [{ index: 0, delta: { role: "assistant" }, finish_reason: null, logprobs: null }],
              system_fingerprint: null,
            })));

            for await (const chunk of readHotbotSSE(response.body, signal)) {
              if (chunk.done) break;
              if (chunk.error) {
                controller.enqueue(encoder.encode(sseChunk({
                  id: cid, object: "chat.completion.chunk", created, model,
                  choices: [{ index: 0, delta: { content: `[Error: ${chunk.error}]` }, finish_reason: null, logprobs: null }],
                  system_fingerprint: null,
                })));
                break;
              }
              const delta = chunk.choices?.[0]?.delta?.content || chunk.content || "";
              if (delta) {
                controller.enqueue(encoder.encode(sseChunk({
                  id: cid, object: "chat.completion.chunk", created, model,
                  choices: [{ index: 0, delta: { content: delta }, finish_reason: null, logprobs: null }],
                  system_fingerprint: null,
                })));
              }
            }

            controller.enqueue(encoder.encode(sseChunk({
              id: cid, object: "chat.completion.chunk", created, model,
              choices: [{ index: 0, delta: {}, finish_reason: "stop" }],
              system_fingerprint: null,
            })));
            controller.enqueue(encoder.encode(SSE_DONE));
          } catch (err) {
            controller.enqueue(encoder.encode(sseChunk({
              id: cid, object: "chat.completion.chunk", created, model,
              choices: [{ index: 0, delta: { content: `[Stream error: ${err.message || String(err)}]` }, finish_reason: "stop" }],
              system_fingerprint: null,
            })));
            controller.enqueue(encoder.encode(SSE_DONE));
          } finally {
            controller.close();
          }
        },
      }),
      { headers: SSE_HEADERS_NO_BUFFER }
    );
  }
}
