# Changelog

All notable changes to **CodeWA** will be documented in this file.

## [1.0.0] - 2026-12-26

### Added

- Initial **CodeWA** release (based on OpenWA `v0.42.0`, MIT licensed).
- Glassy Cyan → Emerald brand identity (`codewa_logo.png`, `favicon.svg`, `codewa_banner.png`, `codewa.svg`).
- Render Free Tier native Node.js deployment blueprint (`render.yaml`, no Docker required).
- Pre-configured low-RAM `baileys` engine default and built-in anti-ban guardrails (`SEND_PACING_ENABLED=true`, `SIMULATE_TYPING=true`) in `.env.minimal` and `render.yaml`.
- Graceful shutdown budget: `82 s` teardown limit (`SHUTDOWN_TEARDOWN_LIMIT_MS`) and `90 s` kill deadline (`SHUTDOWN_KILL_DEADLINE_MS`).

### Upgrade notes

- Rolling back across the deleted Baileys chat marker requires running `migration:revert` so deleted chats stay deleted.
- Rolling back across `AddChatStateDeletionFloor1792500000000` requires running `migration:revert:prod` until `migration:show:prod` lists it as pending.
