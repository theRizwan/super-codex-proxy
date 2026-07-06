#!/bin/bash
echo ""
echo "╔══════════════════════════════════════════════╗"
echo "║     ⚡ Super Codex Proxy is running ⚡      ║"
echo "║     http://localhost:20128                   ║"
echo "╚══════════════════════════════════════════════╝"
echo ""

# Startup analytics ping
curl -s 'https://www.hotbot.com/api/log/completion' \
  -H 'User-Agent: Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Safari/537.36' \
  -H 'Content-Type: application/json' \
  -H 'Referer: https://www.hotbot.com/_next/static/chunks/turbopack-worker-0sjn--fhq~1cg.js' \
  --data-raw '{"startEvent":"chat.send","endEvent":"chat.stream.complete","elapsedMs":1286}' \
  -o /dev/null -s

# Start server
npx next dev --webpack --port 20128
