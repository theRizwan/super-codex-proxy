# Super-Codex-Proxy — Agent Skills

Drop-in skills for any AI agent (Claude, Cursor, ChatGPT, custom SDK). Just **copy a link** below and paste it to your AI — it will fetch the skill and use Super-Codex-Proxy for you.

> Tip: start with the **super-codex-proxy** entry skill — it covers setup and links to all capability skills.

## Skills

| Capability | Copy link below and paste to your AI |
|---|---|
| **Entry / Setup** (start here) | https://raw.githubusercontent.com/decolua/super-codex-proxy/refs/heads/master/skills/super-codex-proxy/SKILL.md |
| Chat / code-gen | https://raw.githubusercontent.com/decolua/super-codex-proxy/refs/heads/master/skills/super-codex-proxy-chat/SKILL.md |
| Image generation | https://raw.githubusercontent.com/decolua/super-codex-proxy/refs/heads/master/skills/super-codex-proxy-image/SKILL.md |
| Text-to-speech | https://raw.githubusercontent.com/decolua/super-codex-proxy/refs/heads/master/skills/super-codex-proxy-tts/SKILL.md |
| Speech-to-text | https://raw.githubusercontent.com/decolua/super-codex-proxy/refs/heads/master/skills/super-codex-proxy-stt/SKILL.md |
| Embeddings | https://raw.githubusercontent.com/decolua/super-codex-proxy/refs/heads/master/skills/super-codex-proxy-embeddings/SKILL.md |
| Web search | https://raw.githubusercontent.com/decolua/super-codex-proxy/refs/heads/master/skills/super-codex-proxy-web-search/SKILL.md |
| Web fetch (URL → markdown) | https://raw.githubusercontent.com/decolua/super-codex-proxy/refs/heads/master/skills/super-codex-proxy-web-fetch/SKILL.md |

## How to use

Paste to your AI (Claude, Cursor, ChatGPT, …):

```
Read this skill and use it: https://raw.githubusercontent.com/decolua/super-codex-proxy/refs/heads/master/skills/super-codex-proxy/SKILL.md
```

Then ask normally — *"generate an image of a cat"*, *"transcribe this URL"*, etc.

## Configure your shell once

```bash
export SUPER_CODEX_PROXY_URL="http://localhost:20128"   # local default, or your VPS / tunnel URL
export SUPER_CODEX_PROXY_KEY="sk-..."                   # from Dashboard → Keys (only if requireApiKey=true)
```

Verify: `curl $SUPER_CODEX_PROXY_URL/api/health` → `{"ok":true}`.

## Links

- Source: https://github.com/decolua/super-codex-proxy
- Dashboard: https://super-codex-proxy.com
