# Docker

Run Super-Codex-Proxy in a container. Published image: [`decolua/super-codex-proxy`](https://hub.docker.com/r/decolua/super-codex-proxy) — multi-platform `linux/amd64` + `linux/arm64`.

---

# 👤 For Users

## Quick start

```bash
docker run -d \
  -p 20128:20128 \
  -v "$HOME/.super-codex-proxy:/app/data" \
  -e DATA_DIR=/app/data \
  --name super-codex-proxy \
  decolua/super-codex-proxy:latest
```

App listens on port `20128`. Open: http://localhost:20128

## Manage container

```bash
docker logs -f super-codex-proxy        # view logs
docker stop super-codex-proxy           # stop
docker start super-codex-proxy          # start again
docker rm -f super-codex-proxy          # remove
```

## Data persistence

```bash
-v "$HOME/.super-codex-proxy:/app/data" \
-e DATA_DIR=/app/data
```

Without `DATA_DIR`, the app falls back to `~/.super-codex-proxy/` (macOS/Linux) or `%APPDATA%\super-codex-proxy\` (Windows). In the container, `DATA_DIR=/app/data` makes the bind mount work.

Data layout under `$DATA_DIR/`:

```text
$DATA_DIR/
├── db/
│   ├── data.sqlite       # main SQLite database
│   └── backups/          # auto backups
└── ...                   # certs, logs, runtime configs
```

Host path: `$HOME/.super-codex-proxy/db/data.sqlite`
Container path: `/app/data/db/data.sqlite`

## Optional env vars

```bash
docker run -d \
  -p 20128:20128 \
  -v "$HOME/.super-codex-proxy:/app/data" \
  -e DATA_DIR=/app/data \
  -e PORT=20128 \
  -e HOSTNAME=0.0.0.0 \
  -e DEBUG=true \
  --name super-codex-proxy \
  decolua/super-codex-proxy:latest
```

## Optional Headroom sidecar

The Super-Codex-Proxy image does not bundle Python or Headroom. To use Headroom in Docker, run it as a separate service and point Super-Codex-Proxy at that proxy:

```yaml
services:
  super-codex-proxy:
    image: decolua/super-codex-proxy:latest
    ports:
      - "20128:20128"
    volumes:
      - "$HOME/.super-codex-proxy:/app/data"
    environment:
      DATA_DIR: /app/data
      HEADROOM_URL: http://headroom:8787
    depends_on:
      - headroom

  headroom:
    image: ghcr.io/chopratejas/headroom:latest
    ports:
      - "8787:8787"
```

In the dashboard, open `Endpoint` → `Token Saver` → `Headroom`, confirm the URL is `http://headroom:8787`, recheck status, then enable Headroom.

If Headroom runs on the Docker host instead of as a sidecar, use `http://host.docker.internal:8787` on macOS/Windows. On Linux, add `--add-host=host.docker.internal:host-gateway` or the equivalent compose `extra_hosts` entry.

## Update to latest

```bash
docker pull decolua/super-codex-proxy:latest
docker rm -f super-codex-proxy
# re-run the quick start command
```

---

# 🛠 For Developers

## Build image locally (test)

```bash
cd app && docker build -t super-codex-proxy .

docker run --rm -p 20128:20128 \
  -v "$HOME/.super-codex-proxy:/app/data" \
  -e DATA_DIR=/app/data \
  super-codex-proxy
```

## Publish (automatic via CI)

Push a git tag `v*` → GitHub Actions builds multi-platform (amd64+arm64) and pushes to:
- `ghcr.io/decolua/super-codex-proxy:v{version}` + `:latest`
- `decolua/super-codex-proxy:v{version}` + `:latest`

```bash
# Use scripts/release.js (recommended)
node scripts/release.js "Release title" "Notes"

# Or manually
git tag v0.4.x && git push origin v0.4.x
```

Workflow: `app/.github/workflows/docker-publish.yml`
