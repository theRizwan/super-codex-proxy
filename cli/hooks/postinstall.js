#!/usr/bin/env node

// Postinstall: warm-up SQLite deps into ~/.super-codex-proxy/runtime so the first
// `super-codex-proxy` start doesn't need network. Failure here is non-fatal —
// cli.js will retry at runtime if anything is missing.
const { ensureSqliteRuntime } = require("./sqliteRuntime");
const { ensureTrayRuntime } = require("./trayRuntime");

try {
  ensureSqliteRuntime({ silent: false });
  console.log("[super-codex-proxy] runtime SQLite deps ready");
} catch (e) {
  console.warn(`[super-codex-proxy] runtime warm-up skipped: ${e.message}`);
}

try {
  ensureTrayRuntime({ silent: false });
} catch (e) {
  console.warn(`[super-codex-proxy] tray runtime skipped: ${e.message}`);
}

process.exit(0);
