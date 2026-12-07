# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Deprecated

- `subscriptions.retrieve`: `auto_charge.spender_type` `legacy_wallet` is no longer returned (OrcaRail holds no spender wallets); only `hub` remains.

## [1.3.0] - 2026-11-09

### Security

- `--api-base` / `ORCARAIL_API_BASE` must use https; plain http is accepted only for `localhost`, `127.0.0.1` and `[::1]`. The API key and secret are sent as HTTP Basic auth on every request. `payment_intents.simulate` now times out after 30 seconds.
- `destructiveHint` is now `true` for every write tool except the additive `*.create` tools, as the MCP spec defines it. `*.update`, `subscriptions.resume` and `payment_intents.simulate` change existing resources and were marked non-destructive, so clients could skip their confirmation prompt.
- Tool arguments that go into URL paths (`id`, `slug`, `organization_id`, `price_id`, `product_id`) now accept only letters, digits, `_` and `-`. A prompt-injected value such as `../subscriptions?limit=100` could otherwise reach endpoints outside the `--tools` allowlist.

## [1.2.2] - 2026-10-31

### Changed

- `payment_intents.complete` description: the call is required once the customer returns; until then a paid intent stays `processing` and the payment is not final or withdrawable.

## [1.2.1] - 2026-10-24

### Changed

- Requires Node.js 20 or newer (Node 18 reached end-of-life in April 2025). CI tests Node 20, 22 and 24.

### Security

- Dev tooling upgraded (Vitest 4, typescript-eslint 8, esbuild 0.28). `npm audit` reports 0 issues.

## [1.2.0] - 2026-09-29

### Added

- Live vs sandbox awareness. The mode comes from the API key: `ak_test_` means a sandbox organization (testnets, no real funds), `ak_live_` means live (real funds).
  - Server `instructions` tell the agent which mode it is in. In live mode they ask it to confirm with the user before any write.
  - New `account.get_mode` tool returns `mode`, `livemode`, `organizationId`, `keyPrefix` and `apiBase`.
  - New `payment_intents.simulate` tool completes a payment without a wallet. It is registered only for sandbox keys.
  - Tool annotations: `readOnlyHint` on list/retrieve/rates tools, `destructiveHint` on cancel/delete/deactivate/complete/confirm.
  - The startup line on stderr shows the mode.

### Removed

- `livemode` input on `products.create` / `products.update`: it follows the organization (the API ignored it).

## [1.1.2] - 2026-09-25

### Fixed

- Tool descriptions now document the API contract agents need:
  - `payment_intents.create` and `subscriptions.create`: where `tokenId`/`token_id` and `networkId`/`network_id` come from, what the response contains, and what each `collection_method` does.
  - `pay.cancel_by_slug`: works without credentials for anyone holding the slug.
  - `payment_intents.cancel`, `products.delete`, `prices.deactivate`: behavior and safer alternatives (`products.delete` is permanent and fails while prices are in use; `prices.deactivate` sets `active: false`).
  - `organization_id` on every catalog tool explains the `--organization-id` fallback.

## [1.1.1] - 2026-09-25

### Fixed

- `subscriptions.cancel` description now matches API behavior: it cancels at period end when `cancel_at_period_end` was already set, and points period-end requests to `subscriptions.update`.

## [1.1.0] - 2026-08-11

### Changed

- Credentials are optional at startup. Public tools (`rates.*`, `pay.*`) work without an API key/secret.
- Private tools without credentials return a clear tool error instead of refusing to start the server.
- Prefer `ORCARAIL_API_KEY` / `ORCARAIL_API_SECRET` (CLI flags remain supported overrides).

## [1.0.0] - 2026-07-31

### Added

- Initial release: local stdio MCP server wrapping `@orcarail/node`.
- 25 tools across payment intents (create, retrieve, update, confirm, complete, cancel), subscriptions (create, retrieve, update, cancel, resume, list, list_payment_links), catalog products and prices, exchange rates, and hosted pay slugs.
- `--tools` filter (Stripe-style), `--api-base` override, and `--organization-id` default for catalog tools.
- Credentials via `--api-key`/`--api-secret` flags or `ORCARAIL_API_KEY`/`ORCARAIL_API_SECRET` environment variables.
- Setup docs for Claude Code, Cursor, and Codex.
