# Changelog

All notable changes to **CodeWA** will be documented in this file.

## [1.0.1] - 2026-12-27

### Added

- Chat list: `lastMessageFromMe` indicates whether the account sent the previewed message from any device.

### Fixed

- Baileys: malformed phone, group, privacy, channel, broadcast, and unknown-host IDs now return `400` immediately (and `0@c.us` profile picture returns `null` immediately) instead of waiting 30–60 s and failing with `503`.
- Sessions: with `AUTO_START_SESSIONS=true`, failed engine launches at boot now retry on reconnect backoff and surface `lastError` while `initializing`.
- Dashboard: session cards display boot failure reasons while `initializing` (auto-refreshed within 30 s) and deduplicate deleted message rows cleanly.
- Events & SQLite: `message.ack` is now always dispatched after `message.sent`; acks arriving during media fetch are preserved; channel posts read on another device no longer emit bogus `message.ack`.
- whatsapp-web.js: own-device `author`/`from`/`to` normalization, 30 s profile picture timeout, and quote/location/call fields preserved on `message.sent`.
- Plugins: permanent loop guard on `message:sent` hooks and `null` fast-return from `engine.getGroupInfo` for malformed group IDs.
- Dashboard i18n: updated all 14 non-English locale files to CodeWA branding (preserving `X-OpenWA-Signature` / `X-OpenWA-*` technical headers).
- Development: Windows CRLF line-ending fixes for SDK coverage, chart, and docs check scripts.

## [1.0.0] - 2026-12-26

### Added

- Initial **CodeWA** release (based on CodeWA `v0.42.0`, MIT licensed).
- Glassy Cyan → Emerald brand identity (`codewa_logo.png`, `favicon.svg`, `codewa_banner.png`, `codewa.svg`).
- Render Free Tier native Node.js deployment blueprint (`render.yaml`, no Docker required).
- Pre-configured low-RAM `baileys` engine default and built-in anti-ban guardrails (`SEND_PACING_ENABLED=true`, `SIMULATE_TYPING=true`) in `.env.minimal` and `render.yaml`.
- Graceful shutdown budget: `82 s` teardown limit (`SHUTDOWN_TEARDOWN_LIMIT_MS`) and `90 s` kill deadline (`SHUTDOWN_KILL_DEADLINE_MS`).

### Upgrade notes

- Rolling back across the deleted Baileys chat marker requires running `migration:revert` so deleted chats stay deleted.
- Rolling back across `AddChatStateDeletionFloor1792500000000` requires running `migration:revert:prod` until `migration:show:prod` lists it as pending.
