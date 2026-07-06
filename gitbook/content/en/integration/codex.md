# OpenAI Codex CLI Integration

Integrate Super-Codex-Proxy with OpenAI Codex CLI to route your OpenAI API requests through Super-Codex-Proxy's intelligent routing system.

## Prerequisites

- OpenAI Codex CLI installed
- Super-Codex-Proxy running locally or cloud endpoint configured
- API key from Super-Codex-Proxy dashboard

## Setup

### 1. Configure Environment Variables

Set the following environment variables in your shell configuration file (`~/.bashrc`, `~/.zshrc`, or `~/.bash_profile`):

```bash
# Base URL for Super-Codex-Proxy
export OPENAI_BASE_URL="http://localhost:20128/v1"

# API Key from Super-Codex-Proxy dashboard
export OPENAI_API_KEY="your-super-codex-proxy-api-key"
```

### 2. Reload Shell Configuration

```bash
source ~/.zshrc  # or ~/.bashrc
```

### 3. Verify Configuration

Check that the environment variables are set correctly:

```bash
echo $OPENAI_BASE_URL
echo $OPENAI_API_KEY
```

## Available Models

Super-Codex-Proxy provides the following Codex models:

| Model ID | Description |
|----------|-------------|
| `cx/gpt-5.2-codex` | GPT-5.2 Codex - Latest version |
| `cx/gpt-5.1-codex-max` | GPT-5.1 Codex Max - Extended context |

## Usage Examples

### Basic Usage

```bash
# Use GPT-5.2 Codex
codex --model cx/gpt-5.2-codex "Write a function to sort an array"

# Use GPT-5.1 Codex Max
codex --model cx/gpt-5.1-codex-max "Explain this complex algorithm"
```

### Code Generation

```bash
codex --model cx/gpt-5.2-codex "Create a REST API endpoint for user authentication"
```

### Code Explanation

```bash
codex --model cx/gpt-5.1-codex-max "Explain what this code does: $(cat myfile.js)"
```

## Configuration File

You can also configure Codex CLI using a configuration file. Create or edit `~/.codex/config.json`:

```json
{
  "baseUrl": "http://localhost:20128/v1",
  "apiKey": "your-super-codex-proxy-api-key",
  "defaultModel": "cx/gpt-5.2-codex"
}
```

## Troubleshooting

### Authentication Errors

If you encounter authentication errors:

1. Verify your API key is correct in Super-Codex-Proxy dashboard
2. Check that `OPENAI_API_KEY` environment variable is set
3. Ensure the API key has not expired

### Connection Issues

If you encounter connection errors:

1. Verify Super-Codex-Proxy is running: `curl http://localhost:20128/health`
2. Check environment variables are set correctly
3. Ensure no firewall is blocking port 20128

### Model Not Available

If you get "model not available" errors:

1. Verify the model name matches your Super-Codex-Proxy configuration
2. Check that the OpenAI provider connection is active in Super-Codex-Proxy dashboard
3. Ensure the model is available in your connected providers

## Cloud Endpoint

To use Super-Codex-Proxy cloud endpoint instead of localhost:

```bash
export OPENAI_BASE_URL="https://super-codex-proxy.com"
```

Make sure you have configured your API key in the Super-Codex-Proxy cloud dashboard.

## 🆓 Free Usage (Zero Cost)

Use Super-Codex-Proxy with Codex CLI **for free** by connecting free providers through the dashboard. No credit card needed.

### Step 1: Connect Free Providers

Open dashboard at `http://localhost:20128` and connect one or more free providers:

| Provider | Models | How to Connect |
|----------|--------|----------------|
| **iFlow** | Kimi K2, Qwen3, GLM 4.7, DeepSeek R1, MiniMax M2 | Dashboard → Providers → Connect iFlow → OAuth login |
| **Kiro** | Claude Sonnet 4.5, Haiku 4.5 (FREE Claude!) | Dashboard → Providers → Connect Kiro → AWS Builder ID |
| **Qwen** | Qwen3 Coder Plus/Flash, Vision | Dashboard → Providers → Connect Qwen → Device code |

All are **unlimited and free forever**.

### Step 2: Use Free Models with Codex

```bash
# iFlow models
codex --model if/kimi-k2 "write a React component"
codex --model if/qwen3-coder-plus "build a REST API"
codex --model if/deepseek-r1 "solve this algorithm"

# Kiro (FREE Claude - best quality)
codex --model kr/claude-sonnet-4.5 "refactor this code"

# Qwen models
codex --model qw/qwen3-coder-plus "create a web app"
codex --model qw/qwen3-coder-flash "quick script"
```

### Step 3: Set Default Free Model (Optional)

```json
// ~/.codex/config.json
{
  "baseUrl": "http://localhost:20128/v1",
  "apiKey": "sk_super_codex_proxy",
  "defaultModel": "if/kimi-k2"
}
```

### Best Free Models for Coding

| Model ID | Quality | Best For |
|----------|---------|----------|
| `kr/claude-sonnet-4.5` | ⭐⭐⭐⭐⭐ | Complex coding (FREE Claude) |
| `if/kimi-k2` | ⭐⭐⭐⭐ | General coding & reasoning |
| `if/qwen3-coder-plus` | ⭐⭐⭐⭐ | Code generation |
| `qw/qwen3-coder-plus` | ⭐⭐⭐⭐ | Coding tasks |
| `if/deepseek-r1` | ⭐⭐⭐⭐ | Complex reasoning |

### Pro Tips

- Use `kr/claude-sonnet-4.5` for complex tasks — it's **free Claude**, same quality as paid
- Use `if/kimi-k2` for everyday coding
- Use `if/deepseek-r1` for hard reasoning problems
- No API keys needed — just OAuth login through the dashboard
- All free providers have **unlimited usage** — no monthly caps

## Advanced Configuration

### Custom Timeout

```bash
export OPENAI_TIMEOUT=60  # seconds
```

### Debug Mode

Enable debug mode to see detailed request/response logs:

```bash
export CODEX_DEBUG=true
codex --model cx/gpt-5.2-codex "Your prompt"
```
