---
name: opencode-docs
description: Gist index of the OpenCode V2 documentation: opencode.jsonc server config, CLI/TUI (cli.json, keybinds, themes), agents, models, providers, MCP servers, permissions, skills, plugins, Console, and the build SDK/client. Use when the user asks how to configure OpenCode, where an OpenCode feature is documented, or what a config key, command, or API endpoint does. Gists route to the source file — read it before answering.
metadata:
  author: Jackson Gordon
  version: "1.0.2"
  last-updated: "2026-11-30"
  docs-commit: f3ad1ebaec
---

# OpenCode V2 Docs — TOC Index
> Read this first, then read only 1-2 matching files below. Gists route, they do not answer — ground claims in the full file.
> Source: ~/work/github/anomalyco/opencode/services/site/src/docs/content/ (+ lib/navigation.ts ordering). Generated 2026-11-30, commit f3ad1ebaec.

## Ground rules

- Answer for OpenCode V2 only. Never use `opencode.ai/docs` (V1), never infer V2 field shapes from `config.json`, never fall back to V1 or general web search when the files below cover it.
- Gists route, they do not answer: open the 1-2 matching files and quote config keys, endpoints, and units from them instead of paraphrasing from memory.
- Never guess a keybind command ID, default binding, or config field shape — read the reference file first.
- Terminal-only settings belong in `cli.json`, never in `opencode.json(c)`; server/project settings never in `cli.json`.

## Docs

### `index.mdx`
Install via curl/brew/npm/bun/pnpm Docker ghcr tags, Desktop dmg/deb/rpm/AppImage, or web `opencode pair`. Use when bootstrapping fresh setup and choosing interface before `/connect` providers or Console.

### `config.mdx`
Configure opencode.jsonc locations, precedence, $schema, model, default_agent, permissions, policies, mcp.servers, compaction, warming, and {env:}/{file:} variables. Use when editing server behavior; Not for cli.json terminal settings in cli/config.

### `migrate-v1.mdx`
Migrate V1 to V2 mappings permissions bash→shell, prompt→system, snapshot→snapshots, mcp.servers, compaction keep/buffer, provider npm→package, agent/command/skill files. Use when porting opencode.json and .opencode definitions to native V2.

### `enterprise.mdx`
Deploy org policies via managed config (system dir or MDM) to block free models, require a Console workspace, allow approved providers, and restrict MCP servers and tools. Use when enforcing enterprise policy on managed machines; Not for per-user settings in config.mdx.

### `troubleshooting.mdx`
Diagnose service lifecycle via `opencode service status/restart`, `api get /api/info`, CORS origins, logs run/role, heap-dump and SIGPROF/SIGUSR1 profiles. Use when server unhealthy, CORS blocked, or collecting database paths for GitHub issues.

## Docs — Configure

### `agents.mdx`
Create Markdown or JSONC agents with description, mode primary/subagent/all, model#variant, system, steps, permissions, and default_agent selection. Use when overriding built-ins build/plan/general/explore or wiring reviewer subagents for code review.

### `models.mdx`
Select default `model` provider/model#variant via /models or --model, define aliases modelID, variants settings/headers/body, capabilities.reasoning, compatibility cacheFormat, cache.ttl, and Ollama/LMStudio/vLLM discovery. Use when configuring chat models; Not for Console billing catalog in console/models.

### `skills.mdx`
Create reusable SKILL.md skills under .opencode/skills/<id> with frontmatter name/description, metadata opencode/autoinvoke, and HTTP catalog index.json versioning. Use when advertising task instructions for `skill`-tool loading and gating with `skill` permissions precedence.

### `themes.mdx`
Define TUI themes in cli.json theme.name/mode system/dark/light with base/light/dark hues, categorical aliases, tokens, $hovered states and @dialog surfaces. Use when styling terminal colors; Not for keybinds in cli/config or theme command usage in cli/theme.

### `commands.mdx`
Author slash commands as .opencode/commands/*.md templates with $ARGUMENTS/$1/$2, shell !`...` blocks, frontmatter agent/model/subagent delegation. Use when building /review prompts with background subagents; Not for TUI slash-command execution in cli/commands.

### `plugins.mdx`
Load and manage plugins via `plugins` package/options, .opencode/plugins discovery, `-/*` toggles, and `plugin add/list/check/update/remove`. Use when installing packages or local directories; Not for TUI-only cli.json entries nor authoring hooks in build/plugins.

### `providers.mdx`
Configure LLM providers with package, settings baseURL/apiKey/env, headers/body, timeouts, encoding, Azure resourceName, Bedrock profile/region, Vertex project/location, and WebSocket transport. Use when adding custom OpenAI-compatible endpoints or /connect accounts; Not for TUI /connect flow in cli/providers.

### `websearch.mdx`
Configure websearch provider exa/firecrawl/parallel/tavily/tinyfish via API keys, `provider: random`, 429 cooldown/Retry-After rotation, and permissions rules. Use when enabling current-info search or disabling via `websearch: false`; Not for Console Hosted Web Search billing.

### `network.mdx`
Route traffic via HTTP_PROXY/HTTPS_PROXY/NO_PROXY loopback exclusions, `service set env`, NODE_EXTRA_CA_CERTS PEM, mTLS settings.tls, and --standalone/serve exports. Use when fixing proxy auth, private CA certs, or verifying with `api get /api/info`.

### `snapshots.mdx`
Capture filesystem snapshots around model steps for /undo//redo rollback, restoring tracked files under Git worktree excluding ignored/large files. Use when revising recent prompts and file changes; enable via `snapshots: false` toggle.

### `compaction.mdx`
Summarize long sessions via auto compaction with keep.tokens, buffer percent, manual `api post /api/session/.../compact`, agents.compaction.model, background compaction, and native vs summary checkpoints. Use when approaching context limits or recovering from too-long rejections.

### `formatters.mdx`
Enable post-edit formatting via `formatter: true` using built-ins gofmt/prettier/biome/oxfmt/ruff/shfmt/rustfmt with command $FILE and extensions matching. Use when auto-formatting write/edit/patch output with ordered fallback or overriding/disabling per-language entries.

### `references.mdx`
Attach named outside directories via `references` path/repository/branch aliases with description/hidden, cached under opencode/repos and refreshed every 24h. Use when giving agents shared docs/SDK context without granting extra tool permissions.

### `attachments.mdx`
Attach files via `file:`/`data:` uri, name/description, ?start/?end lines, directory listings, PNG/JPEG/WebP/PDF media handling. Use when sending README/diagram/report context and tuning media.image auto_resize/max_width/max_base64_bytes limits.

### `tools.mdx`
Invoke built-in tools read/glob/grep/edit/write/patch/shell/webfetch/websearch/question/skill/subagent/execute with paging limits plus Code Mode session/worktree and browser namespaces. Use when choosing permissions, external_directory checks, or MCP codemode exposure.

### `mcp-servers.mdx`
Connect MCP servers via mcp.servers local command/remote url, headers, OAuth client_id/callback_port, timeout startup/catalog/execution, protocol legacy/auto, and pool sharing. Use when exposing <server>_<tool> tools, prompts, resources with codemode and permission controls.

### `permissions.mdx`
Gate agent actions with ordered `permissions` action/resource/effect allow/ask/deny, wildcards, shell/read/edit/glob/grep checks, external_directory boundaries, and scanner approvals. Use when asking before shell/push, blocking .env reads, or layering agent rules.

### `policies.mdx`
Enforce binary policies provider.use/tool.use/integration.connect/use/mcp.use/skill.use/plugin.use/websearch.use with wildcards, last-match wins, and managed>Console>global>project precedence. Use when hard-denying providers or shell commands beyond ask/allow permissions.

### `instructions.mdx`
Supply persistent guidance via global/project/nested AGENTS.md discovery plus `instructions` files/globs/URLs like CONTRIBUTING.md loaded after agents. Use when setting build commands, conventions, verification steps with live updates.

### `warming.mdx`
Keep provider prompt caches warm via `warming` prompt/interval/duration defaults 4m/30m, auto mode from cache.ttl, and per-provider settings.cache.warming. Use when pausing between prompts and trading token cost for faster resumes.

## CLI

### `cli/index.mdx`
Launch the full-screen TUI with `opencode`, automate with `opencode run`, start minimal mode with `opencode mini`, and manage servers via `--standalone`, `--server`, and `opencode debug paths`. Use when choosing how to start OpenCode or inspecting local `db`, `config`, and `cache` paths.

### `cli/tui.mdx`
Drive sessions with `@file#lines` context, `!` shell mode, `/` slash commands, `/btw` side questions, `/models`, `/sessions`, `/undo`, and `Ctrl+X` leader shortcuts. Use when typing, attaching files, steering runs, or navigating tabs and history in the terminal.

### `cli/config.mdx`
Configure terminal-only `cli.json` at `~/.config/opencode/cli.json` covering `theme`, `session`, `tabs`, `diffs.source`, `attention`, `mini`, `keybinds.leader`, and `OPENCODE_CLI_CONFIG_CONTENT`. Use when tuning TUI appearance and behavior. Not for `opencode.json(c)` server or project settings.

### `cli/web.mdx`
Serve the browser UI via shared background service, `opencode pair`, SSH `-L` forwarding, `opencode serve --hostname --port`, `OPENCODE_PASSWORD`, and `service set hostname|port|password|cors|env`. Use when accessing OpenCode remotely or exposing it under systemd or Docker.

### `cli/providers.mdx`
Connect accounts from CLI and TUI with `/connect`, `auth login|list|switch|logout`, `--method key`, OAuth device codes, `service set env ANTHROPIC_API_KEY`, Bedrock chains, and Vertex `gcloud` credentials. Use when adding API keys or switching active accounts. Not for server-side `providers` definitions.

### `cli/commands.mdx`
Reference shell commands `run`, `mini`, `session`, `auth`, `models`, `mcp`, `plugin`, `stats`, `serve`, `pair`, `service`, `reload`, `api`, `acp`, `debug`, `upgrade`, and `uninstall` with flags like `--model`, `--session`, and `--format json`. Use when scripting or administering OpenCode from a terminal. Not for TUI slash commands like `/models`.

### `cli/acp.mdx`
Expose OpenCode over Agent Client Protocol with `opencode acp`, Zed `agent_servers`, `opencode-login` terminal auth, `opencode acp --login`, and `--print-logs` diagnostics. Use when embedding OpenCode in Zed or building ACP clients handling sessions, permissions, compaction, and `usage_update`.

### `cli/theme.mdx`
Select TUI themes via settings, `/themes`, `cli.json` `theme.name` and `mode: system|dark|light`, `system` palette derivation, and custom JSON in `~/.config/opencode/themes` with `base`, `hue`, and semantic tokens. Use when changing or authoring terminal colors. Not for broader `themes` styling outside the CLI.

### `cli/plugins.mdx`
Load terminal-only TUI plugins from `cli.json` `plugins` using npm IDs, version pins, local paths, `file://` URLs, `options`, ordered entries, and `-` wildcard disables. Use when adding local TUI components that follow remote servers. Not for server plugins in `opencode.json(c)` or `build/plugins/*`.

### `cli/keybinds.mdx`
Remap TUI shortcuts in `cli.json` under `keybinds` with `leader: ctrl+x`, `leader.timeout`, string or array bindings, object `preventDefault|fallthrough`, and `"none"|false` disables across `session.*`, `model.*`, `diff.*`, and `input.*` IDs. Use when changing default keys or resolving terminal conflicts.

## Build

### `build/index.mdx`
Compare three build paths: author plugins with `@opencode/plugin`, drive a server over HTTP with `@opencode/client`, embed in-process with `@opencode/sdk`. Use when choosing extend vs remote vs embed, including Effect variants.

## Build — Plugins

### `build/plugins/index.mdx`
Describe plugin package layout with `server`, `./tui`, `./gui-experimental`, `./rpc` exports sharing one `@opencode/plugin` dependency plus `plugins` loading and npm publishing. Use when scaffolding multi-part authoring, not for user config in `plugins.mdx`.

### `build/plugins/server.mdx`
Author Promise server part via `Plugin.define({id, setup(ctx)})` using `ctx` transforms, `ctx.tool`, session `prompt/context` hooks, storage, permissions, integrations, and worktrees. Use when adding tools, hooks, commands, or agents inside the server, not for Effect plugins.

### `build/plugins/cli.mdx`
Author TUI `./tui` part with `@opencode/plugin/tui` using `keymap.layer`, slots, dialogs, routes, tabs, cached `data.session/location` APIs, and storage. Use when extending the terminal UI, not for server behavior or `cli.json` user config.

### `build/plugins/gui/index.mdx`
Author Desktop `./gui-experimental` part with `@opencode/plugin/gui` using window `setup` vs Electron `main`, Vite CJS bundle, and `Contract`/`Ipc`/`Registry` tokens. Use when adding Desktop panels, commands, or settings pages, not for TUI.

### `build/plugins/rpc.mdx`
Define Promise RPC with `Rpc.define` using JSON Schema or Standard Schema methods, `errors`, and object-only `events`, registered via `ctx.rpc.register` and called via `client.rpc`. Use when exposing custom server methods to other parts and clients, not for Effect Schema RPC.

### `build/plugins/migrate-v1.mdx`
Port V1 `@opencode-ai/plugin` functions to V2 `Plugin.define` with `setup(ctx)`, covering `plugins` config rename, hook-mapping table, tool transforms, and events cleanup. Use when migrating an existing V1 implementation, not for new plugins.

## Build — Client

### `build/client/index.mdx`
Connect to a running server over HTTP with `@opencode/client` via `OpenCode.make({baseUrl})`, resource methods, lazy `event.subscribe`, typed `client.rpc`, and Node `Service.ensure`. Use when driving remote workflows from an external app, not for embedded SDK.

## Build — SDK

### `build/sdk/index.mdx`
Embed OpenCode in-process with `@opencode/sdk` via `OpenCode.create()` plus `await using`/`close`, in-memory router, `sessions`/`events` aliases, and `plugin()` registration. Use when embedding with zero HTTP hop, not for remote client access.

### `build/sdk/cloudflare.mdx`
Host embedded SDK in Cloudflare Workers via `@opencode/sdk/workerd` `OpenCodeWorkerd.create({storage})` with Durable Object SQLite, durable events, custom `fetch` routing, and hibernation-aware polling. Use when running inside a Durable Object, not for generic Node embedding.

## Build — Effect

### `build/plugins/effect.mdx`
Author Effect-native server plugins with `@opencode/plugin/effect` via `effect(ctx)` returning Effects and Streams with `Scope` lifetime, scoped transforms, hooks, and storage. Use when preferring Effect over Promises for server behavior, not for Promise `server.mdx`.

### `build/plugins/effect/rpc.mdx`
Define Effect RPC with `Rpc.define` plus Effect `Schema.Struct` inputs, outputs, `errors`, and events, registered from plugin Effect and consumed as Effects and Streams. Use when exposing typed Effect methods from Effect plugins, not for Promise JSON Schema RPC.

### `build/client/effect.mdx`
Call a remote server from Effect with `@opencode/client/effect` via `OpenCode.make`, `FetchHttpClient` layer, Effect Streams for events, and inferred RPC arguments plus error-channel declared errors. Use when integrating remote OpenCode into an Effect app, not for Promise client.

### `build/sdk/effect.mdx`
Embed Effect-native host with `@opencode/sdk/effect` via `Effect.scoped` `OpenCode.create()`, shared client Effect semantics, `opencode.plugin()` Effect plugins, and `OpenCode.layer()` service. Use when embedding inside an Effect application, not for Promise SDK.

## API

> nav slug `api` has no matching file under `content/` (deleted or not yet created).

## Console

### `console/index.mdx`
Introduce Console Personal workspace, `/connect`, workspaces, inference, providers, budgets, policies, web search, harnesses, and Go subscriptions. Use when orienting to Console and routing to the right subpage, not for task details.

### `console/models.mdx`
Describe Console pay-as-you-go inference with curated models, `opencode/<model-id>`, `/inference/...` endpoints, per-1M pricing, Jev SystemOne, and auto-recharge. Use when buying credits and calling paid models, not for top-level `models.mdx` config or Go limits.

### `console/providers.mdx`
Connect BYOK accounts via catalog or custom base URL, format, and auth, then toggle Enabled and New models, override Cost Tiers, and enforce Managed providers only. Use when sharing Anthropic, OpenAI, Bedrock, Vertex, or Azure keys workspace-wide, not for Console inference models.

### `console/websearch.mdx`
Enable Hosted Web Search under Integrations so `/connect` clients default to OpenCode Web Search at $0.01 per successful search with zero retention. Use when adding search without per-member keys, not for model inference billing.

### `console/go.mdx`
Subscribe to Go, Go Plus, or Go Teams at $10, $40, or $20 per member for open models via `opencode-go/<model-id>` and `/inference/go` with monthly, weekly, and 5-hour allowances plus Extra Usage. Use when choosing subscription limits and `x-opencode-session` clients, not for pay-as-you-go `console/models.mdx` pricing.

## Console — Workspace

### `console/workspaces.mdx`
Create, switch, delete, or leave workspaces starting from Personal, switch OpenCode with `/connect`, and assign Member, Admin, or Owner roles with ownership transfer. Use when managing workspace lifecycle and role capabilities, not for inviting specific people.

### `console/members.mdx`
Invite members from Settings with 7-day expiring links, manage pending resend or revoke, change roles, remove members with key revocation, and inspect usage. Use when adding or removing teammates and handling SSO or SCIM joins, not for workspace role definitions.

### `console/sso.mdx`
Configure one OIDC or SAML connection with Callback URL, ACS URL, SP Entity ID, TXT `_opencode-console-challenge` domain verification, enforcement with owner bypass, and automatic Member joins. Use when routing sign-in through Google, Entra ID, Okta, or Auth0, not for SCIM provisioning.

### `console/scim.mdx`
Sync membership via SCIM 2.0 at `/console/scim/v2` with Bearer tokens, Okta and Entra provisioning, assign, deactivate, delete, group tags, and token rotation after SSO and domain verification. Use when automating joiner, mover, and leaver flows, not for interactive SSO setup alone.

### `console/budgets.mdx`
Cap spend in Controls for Entire workspace, All members, tags, specific members, or service accounts with USD monthly resets, All-spend versus per-model scope, and HTTP 429 on exceed. Use when enforcing workspace UI spend limits, not for automation endpoint details.

### `console/billing.mdx`
Manage prepaid workspace credits in Settings Billing with Stripe methods, $10, $50, or $100 top-ups plus 4.6% plus $0.31, auto-recharge rules, HTTP 402 on depletion, invoices, and invoiced billing. Use when funding usage and diagnosing payment failures, not for setting budget caps.

## Console — API

### `console/api/index.mdx`
Authenticate scripts with `oc_sk_...` bearer keys as personal Account keys or Service account keys, scoped All, Restricted, or Read only with Models Request and expirations. Use when choosing CI versus personal keys and handling 401 or 403 revocation, not for endpoint request shapes.

### `console/api/models.mdx`
List workspace models via Console list (all providers with edits) and inference lists (OpenCode/Go public catalogs) with limits, prices, capabilities, api.base_url. Use when building clients that offer the same models OpenCode does; Not for inference request shapes in console/api/inference.

### `console/api/inference.mdx`
POST OpenAI Chat Completions, Responses, Anthropic Messages, or Gemini `:generateContent` under `/inference` with Console keys and read `usage.cost` plus `opencode.billing_source` and `allowance`. Use when calling Console models programmatically, not for BYOK custom-provider gateway URLs.

### `console/api/providers.mdx`
Call connected BYOK providers at `/inference/custom/<connection_id>` plus Chat, Responses, Messages, or Gemini paths using service-account keys and alternate `x-api-key` headers. Use when reusing workspace provider credentials from custom tools, not for Console pay-as-you-go inference.

### `console/api/usage-export.mdx`
Download workspace daily usage as CSV (requests, tokens, cost per day/member/provider/model) via GET /console/api/v2/usage/export with range and user_id. Use when exporting billing/usage data or scheduling reports; Not for setting budget caps in console/budgets.

## Console — Harnesses

### `console/harnesses/index.mdx`
Point Claude Code, Codex, Hermes, Pi, or Raycast at `/inference` or `/inference/go` with `oc_sk_...` keys, send `x-opencode-session`, and add Console MCP at `/console/mcp`. Use when choosing harness support for pay-as-you-go versus Go and MCP, not for OpenCode `/connect` setup.

### `console/harnesses/claude-code.mdx`
Set `ANTHROPIC_BASE_URL` to Console Anthropic plus `ANTHROPIC_AUTH_TOKEN`, map `ANTHROPIC_DEFAULT_OPUS`, `SONNET`, and `HAIKU` models, and add Console MCP via HTTP. Use when running GPT, Gemini, or Go models from Claude Code, not for Codex configuration.

### `console/harnesses/codex.mdx`
Define `opencode` and `opencode-go` providers in `~/.codex/config.toml` with `base_url`, `env_key`, `wire_api responses`, switch models with `--model`, and add Console MCP. Use when running Claude, Gemini, or Go models from Codex profiles, not for Claude Code variables.

### `console/harnesses/hermes.mdx`
Select `opencode-zen` with `OPENCODE_ZEN_API_KEY` or `opencode-go` with `OPENCODE_GO_API_KEY` via `hermes model`, store selection in `config.yaml`, and add OAuth Console MCP. Use when using Hermes built-in providers requiring v0.21.6 session support, not for manual base URLs.

### `console/harnesses/openclaw.mdx`
Use Console pay-as-you-go and Go models from OpenClaw via `opencode`/`opencode-go` providers, browser OAuth or `OPENCODE_API_KEY`, and Console MCP. Use when running OpenClaw agents on Console models; Not for Claude Code or Codex harness setup.

### `console/harnesses/pi.mdx`
Use Pi `opencode` or `opencode-go` providers with `OPENCODE_API_KEY`, select `opencode-go/kimi-k3`, set defaults in `settings.json`, refresh with `pi update --models`, and add MCP. Use when running Console or Go models from Pi login flows, not for Hermes or Raycast setup.

### `console/harnesses/raycast.mdx`
Provide Console or Go models in Raycast AI Chat, Quick AI, and Commands via the OpenCode extension requiring Raycast Pro, paste API key preference, and Refresh Models. Use when picking workspace models from Raycast picker and installing MCP, not for CLI agent configuration.

## Ungrouped

### `claude-agent.mdx`
Run Claude Code 2.1.248+ as the `claude-agent` provider via `/connect`, `auth login claude-agent`, `OPENCODE_CLAUDE_PATH`, and `settings` mapping to `ANTHROPIC_BASE_URL`. Use when wiring a Claude subscription or API key through local Claude Code installs.
