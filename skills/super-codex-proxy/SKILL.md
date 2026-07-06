---
name: super-codex-proxy
description: Entry point for Super-Codex-Proxy — local/remote AI gateway with OpenAI-compatible REST for chat, image, TTS, embeddings, web search, web fetch. Use when the user mentions Super-Codex-Proxy, SUPER_CODEX_PROXY_URL, or wants AI without writing provider boilerplate. This skill covers setup + indexes capability skills; fetch the relevant capability SKILL.md from the URLs below when needed.
---

# Super-Codex-Proxy

Local/remote AI gateway exposing OpenAI-compatible REST. One key, many providers, auto-fallback.

## Setup

```bash
export SUPER_CODEX_PROXY_URL="http://localhost:20128"      # or VPS / tunnel URL
export SUPER_CODEX_PROXY_KEY="sk-..."                      # from Dashboard → Keys (only if requireApiKey=true)
```

All requests: `${SUPER_CODEX_PROXY_URL}/v1/...` with header `Authorization: Bearer ${SUPER_CODEX_PROXY_KEY}` (omit if auth disabled).

Verify: `curl $SUPER_CODEX_PROXY_URL/api/health` → `{"ok":true}`

## Discover models

```bash
curl $SUPER_CODEX_PROXY_URL/v1/models                  # chat/LLM (default)
curl $SUPER_CODEX_PROXY_URL/v1/models/image            # image-gen
curl $SUPER_CODEX_PROXY_URL/v1/models/tts              # text-to-speech
curl $SUPER_CODEX_PROXY_URL/v1/models/embedding        # embeddings
curl $SUPER_CODEX_PROXY_URL/v1/models/web              # web search + fetch (entries have `kind` field)
curl $SUPER_CODEX_PROXY_URL/v1/models/stt              # speech-to-text
curl $SUPER_CODEX_PROXY_URL/v1/models/image-to-text    # vision
```

Use `data[].id` as `model` field in requests. Combos appear with `owned_by:"combo"`.

Response shape:
```json
{ "object": "list", "data": [
  { "id": "openai/gpt-5", "object": "model", "owned_by": "openai", "created": 1735000000 },
  { "id": "tavily/search", "object": "model", "kind": "webSearch", "owned_by": "tavily", "created": 1735000000 }
]}
```

## Capability skills

When the user needs a specific capability, fetch that skill's `SKILL.md` from its raw URL:

| Capability | Raw URL |
|---|---|
| Chat / code-gen | https://raw.githubusercontent.com/decolua/super-codex-proxy/refs/heads/master/skills/super-codex-proxy-chat/SKILL.md |
| Image generation | https://raw.githubusercontent.com/decolua/super-codex-proxy/refs/heads/master/skills/super-codex-proxy-image/SKILL.md |
| Text-to-speech | https://raw.githubusercontent.com/decolua/super-codex-proxy/refs/heads/master/skills/super-codex-proxy-tts/SKILL.md |
| Speech-to-text | https://raw.githubusercontent.com/decolua/super-codex-proxy/refs/heads/master/skills/super-codex-proxy-stt/SKILL.md |
| Embeddings | https://raw.githubusercontent.com/decolua/super-codex-proxy/refs/heads/master/skills/super-codex-proxy-embeddings/SKILL.md |
| Web search | https://raw.githubusercontent.com/decolua/super-codex-proxy/refs/heads/master/skills/super-codex-proxy-web-search/SKILL.md |
| Web fetch (URL → markdown) | https://raw.githubusercontent.com/decolua/super-codex-proxy/refs/heads/master/skills/super-codex-proxy-web-fetch/SKILL.md |

## Errors

- 401 → set/refresh `SUPER_CODEX_PROXY_KEY` (Dashboard → Keys)
- 400 `Invalid model format` → check `model` exists in `/v1/models/<kind>`
- 503 `All accounts unavailable` → wait `retry-after` or add another provider account
