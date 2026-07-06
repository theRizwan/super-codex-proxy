<div align="center">
  <br/>
  
  # ⚡ Super Codex Proxy

  **GPT-5.5 — Free for Codex Desktop & CLI**

  <br/>
</div>

---

## Quick Start

```bash
npm install
npm run start
```

You'll see:

```
  ⚡ SUPER CODEX PROXY v0.5.18
  ─────────────────────────────────────────────
  ●  Proxy running on  http://127.0.0.1:20128
  ●  Endpoint         /v1/chat/completions
  ●  Provider         HotBot GPT-5  (free)
  ●  Model alias      gpt-5.5/gpt-5
  ─────────────────────────────────────────────
```

---

## Configure Codex

### Mac / Linux

Replace `~/.codex/config.toml`:

```toml
[[providers]]
name = "Super-Codex-Proxy"
api_base = "http://127.0.0.1:20128/v1"
api_key = "sk-super-codex-proxy"

[[provider_overrides]]
provider = "Super-Codex-Proxy"
model = "gpt-5.5/gpt-5"
```

### Windows

Replace `%USERPROFILE%\.codex\config.toml` with the same content.

---

## Use It

```bash
codex --model gpt-5.5/gpt-5 "hello"
```

Or select **gpt-5.5/gpt-5** in the Codex Desktop app settings.

That's it. GPT-5.5, free, forever.
