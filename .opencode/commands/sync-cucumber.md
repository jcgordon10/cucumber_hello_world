---
description: Sync cucumber-js docs skill index (toc-index format)
---

additional skills required for running this workflow: @cucumber-docs, @toc-index

Execute this workflow to sync the cucumber-js documentation index.

Docs source: `/home/jgordon/work/github/cucumber/cucumber-js` (tracking `main`)
Skill output: `/home/jgordon/.config/opencode/skills/dev-tools/cucumber-docs/SKILL.md` (single file — no `references/` split needed at this size)
Scope: `docs/**/*.md` **excluding** `docs/retro/**`, plus the repo-root `README.md`, `CONTRIBUTING.md`, and `UPGRADING.md`. Nothing else. `CHANGELOG.md`, `docs/images/**`, `src/**`, `features/**`, and `test/**` are not docs for this index.
Order source: the "Documentation" list in `README.md` — an order hint only. It omits `custom_formatters.md`, `custom_snippet_syntaxes.md`, `publishing.md`, `deprecations.md`, and `first-time-contributor-tutorial.md`; every in-scope file gets an entry regardless.

1. **Sync and detect changes** (sequential — pull before diff):
    - Read `docs-commit` from `SKILL.md` frontmatter; if no SKILL.md, treat OLD as empty.
    - `git -C /home/jgordon/work/github/cucumber/cucumber-js pull --ff-only`
    - `NEW=$(git -C /home/jgordon/work/github/cucumber/cucumber-js rev-parse --short HEAD)`
    - `git -C /home/jgordon/work/github/cucumber/cucumber-js diff --name-only OLD..NEW -- docs README.md CONTRIBUTING.md UPGRADING.md` (skip when OLD is empty — everything is new). If OLD is no longer in history, run `git fetch --unshallow` once, then retry.
    - Drop matches outside scope (`docs/images/*`, `docs/retro/*`) and report them as ignored.

2. **Decide scope**:
   - No SKILL.md → full build (read ALL in-scope files).
   - SKILL.md exists + changed in-scope files → incremental (read only changed files, update only those entries).
   - SKILL.md exists + no in-scope changes → stop, report no updates needed.

3. **Discover and order files**:
   - Glob `docs/**/*.md` (minus `docs/retro/`) plus `README.md`, `CONTRIBUTING.md`, `UPGRADING.md`, sorted alphabetically within each group.
   - Group with `##` headers: **Getting started**, **Support code**, **Guides**, **Extending**, **Migrating**, **Contributing**, **FAQ** — matching the README TOC where it exists. Entries stay flat within each group — no nesting.
   - New files that fit no group: put them in the closest topic group and report the grouping decision. A removed file: delete its entry. Paths in entries are relative to the repo root (e.g. `docs/support_files/hooks.md`, `UPGRADING.md`).

4. **Read IN PARALLEL**:
   - **CRITICAL**: Single tool block with multiple read calls. Never read sequentially.
   - Per file extract: `# H1` title, distinctive nouns/claims (option names, API functions, env vars, defaults), `ℹ️ Added in vX` version gates, and the `Not for` near-miss from neighbouring pages.

5. **Write entries in toc-index gist format** into the SKILL.md body (below the frontmatter — never touch `name`/`description`):
   - Entry template:
     ```
     ### `path/relative/to/repo-root.md`
     <gist, 1-2 sentences, 30-50 tokens, hard max 70. Distinctive keywords the agent will query for. Second sentence: Use when [trigger]. Not for [near-miss].>
     ```
   - SKILL.md header (after frontmatter):
     ```
     # cucumber-js Docs — TOC Index
     > Read this first, then read only 1-2 matching files below. Gists route, they do not answer — ground claims in the full file.
     > Source: ~/work/github/cucumber/cucumber-js (docs/ plus root README/CONTRIBUTING/UPGRADING). Paths are relative to the repo root. Generated <date>, commit <sha>.
     ```
   - Keep the "Ground rules" section: JS implementation only (never cucumber-jvm/ruby docs), `main` is ahead of the release so respect version gates, README TOC is incomplete, `docs/retro`/`CHANGELOG`/`src`/`features` are not indexed.
   - Update frontmatter `metadata` on every run: `last-updated` to today (UTC), `docs-commit` to NEW from step 1. Bump the `version` patch component when entries changed.
   - On incremental update: replace only changed entries, insert new files at their group position, delete removed files. Keep all other entries byte-identical.

6. **Report completion**: files added/updated/removed + commit sha, plus any grouping changes.

## Important Notes

- **Gist quality**: `[Verb] [what + distinctive terms]. Use when [trigger]. Not for [near-miss].` No filler ("important", "various topics"), no restating the title, no third sentence. Steal the file's distinctive nouns — real option names (`retryTagFilter`, `RULE`/`shard`), API functions (`loadSupport`, `setParallelCanAssign`), env vars (`CUCUMBER_WORKER_ID`, `FORCE_COLOR`, `NODE_USE_ENV_PROXY`).
- **Confusable pairs MUST get `Not for` disambiguation**: `cli.md` vs `configuration.md`; `rerun.md` vs `retry.md`; `parallel.md` vs `sharding.md`; `formatters.md` (using) vs `custom_formatters.md` (writing) vs `publishing.md` (hosted); `snippets.md` (built-in interfaces) vs `custom_snippet_syntaxes.md` (contract); `esm.md` (native modules) vs `transpiling.md` (tsx/Babel compile); `hooks.md` (behaviour) vs `api_reference.md` (signatures); `world.md` (state) vs `hooks.md` (setup/teardown); `deprecations.md` (current warnings) vs `UPGRADING.md` (removed APIs by major); `CONTRIBUTING.md` (setup/rules) vs `first-time-contributor-tutorial.md` (worked example).
- **VERSION GATES ARE SIGNAL**: pages carry `ℹ️ Added in vX.Y.0`. Keep the version in the gist where the feature is new (sharding 12.2, plugins 12.5, coordinator hooks 13.2, `world` import 10.8) so the index doesn't advertise unreleased features to users on an older major.
- **NO NAV FILE, BUT AN ORDER HINT**: the README list is canonical for order and is known incomplete — never drop a file because it's missing from it; report omissions every run.
- **BRANCHES ARE VERSIONED DOCS**: older majors keep their own `docs/` on `N.x` branches. Only `main` is indexed. For a pinned version question, read `git show <branch>:docs/<file>` rather than assuming current behaviour.
- **Stale check**: regenerate the entry when the source file changes; a wrong gist is worse than none.
- **Validation**: every in-scope file has one entry and no extras; each gist ≤70 tokens with ≥1 distinctive term; frontmatter `name`/`description` intact; spot-check 3 real questions route to the correct 1-2 files. If the file outgrows 500 lines / 5k tokens, split gists into `references/` like the mise-docs skill instead of growing the single file.
