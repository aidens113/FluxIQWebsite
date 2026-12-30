# Static Site Simplification & Connections Model Update

Status: Complete
Status detail: Rebuilt getfluxiq.com as a static, animation-free site preserving the exact dark-ink and amber palette and updated to FluxIQ Core's exp/connections symbolic Connections Engine model; verified with full check/test/build/site-check suite.
Created: 2026-12-29
Last updated: 2026-12-29
Owner: Senior supervisor agent
Scope: Remove all complex animations and client-side animation loops from getfluxiq.com, preserve the brand palette and typography, and rewrite content and sections to reflect FluxIQ's exp/connections model; excludes changing hosting infrastructure or pushing to main.
Paired document: none
Related: [AGENTS.md](../../AGENTS.md), [Site Architecture](../architecture/README.md), [Working Document Index](./README.md)

---

## Current State

- **Goal:** Completely redo getfluxiq.com into a simple, static, clean website keeping the exact dark-ink and amber color scheme (`#0c0d0f`, `#111214`, `#f5b83d`, `#7fc99b`, Geist + Geist Mono), removing every complex animation (hero demo player, animated savings chart, 8-day track playhead, animated RoofLeads concept app, animated pairing wire loop, crossfading paper stack, scroll-reveal animation), and updating all copy and architecture sections to match the new FluxIQ model on `aidens113/FluxIQ` (`exp/connections` @ `8ca3f7c`).
- **Branch:** Working on `feat/static-redesign-connections` off `dev`. Will merge into `dev` and push `dev` once all checks and visual inspection pass; `main` remains untouched without explicit user approval.
- **Done:** Cloned `FluxIQWebsite`, audited `FluxIQ` `exp/connections` (`8ca3f7c`) and `FluxIQWebExtension` `exp/connections`, removed all 23 complex animation directories/files and client clocks, rebuilt every page section as pure static Server Components across three parallel worker lanes (`top-sections`, `core-sections`, `lower-and-extension`), updated `docs/architecture/README.md`, and passed the full `pnpm check`, `pnpm test`, `pnpm build`, and `pnpm test:site` verification suite (131.2 KB gzip JS, down from ~177 KB; 92 files, down from 157).
- **Not verified:** Live browser screenshot rendering via Chrome DevTools MCP (MCP server was not connected in this session; `pnpm preview` started and stopped cleanly, and component layouts/responsive guards were audited in source).
- **Next step:** Merge `feat/static-redesign-connections` into `dev` and push `dev` to `origin`; `main` awaits explicit user approval per `AGENTS.md`.
- **Blockers:** None.

---

## Verified Product Claims & Sources

Every claim on the redesigned site is checked against `aidens113/FluxIQ` (`exp/connections` @ `8ca3f7c`) and `aidens113/FluxIQWebExtension` (`exp/connections`):

- **Domain-neutral symbolic-first framework:** Core stays domain-neutral with zero web/DOM assumptions (`docs/working/symbolic-connections-engine-plan.md`, `web-vocabulary` audit rule) and zero LLM imports inside `runtime/connections/` (`connections-zero-llm` audit rule).
- **FluxNode & `defineEnvironment`:** Tasks are declared as `FluxNode`s; any target (web, desktop, mobile, API, custom app) plugs in via `defineEnvironment` reporting Environment Nodes and executing declared actions (`README.md`, `packages/contracts/src/environment-nodes/`). Visual environments can also pair with `@fluxiq/visual-adapter` (`packages/flux-visual-adapter/package.json`).
- **Embedded or server execution:** Runs in one Node.js 22+ process via `FluxIQ.local()` (no server, no pairing) or multi-process via `fluxiq dev` + local Next.js control panel + `@fluxiq/sdk` `FluxIQ.connect()` (`README.md`, `packages/fluxiq/package.json` v0.94.0).
- **4-layer symbolic knowledge model & `@fluxiq/fxkm`:** L1 Global Model (`global-model.fxkm`, 230k+ normalized facts, 141k+ lexicon entries, zero cycles, zero contradictions, built from license-clean open sources including Schema.org, Open English WordNet, ConceptNet/VerbNet/WAI-ARIA/ISO), L2 Environment-Class Packs (pluggable and fine-tunable via `@fluxiq/sdk`), L2.5 Workspace Learned Layer (persisted rules, parameterized reusable subflows, contrastive examples), and L3 ephemeral Run Working Memory (`ref` and `secret` stripped). Backed by `@fluxiq/fxkm`, a Rust `napi-rs` zero-copy mmap engine delivering sub-millisecond symbolic lookups and scoring (`docs/working/connections-scale-and-intelligence-plan.md`, `docs/working/symbolic-connections-engine-plan.md`, `packages/fxkm/`).
- **3-tier execution loop & sparse Teacher LLM:** Saved compiled Flows replay deterministically with zero LLM calls; otherwise goals decompose into typed subgoals, reusing parameterized subflows and running local symbolic inference + learned GBDT ranking + dynamic local re-orientation at CPU speed. Only on an `"unknown"` `KnowledgeGap` (after checking offline recordings and fail-closed `explorable: true` safe probes) does an optional Teacher LLM (`teacherOnGap: "auto" | "off"`) take a targeted step, which is causally verified (`StateDiff`), checked by the Static Knowledge Verifier and Offline State Engine, and distilled back into local knowledge (`docs/working/hierarchical-subgoal-subflow-learning.md`, `docs/working/real-web-symbolic-lab-loop.md`).
- **Explainability & safety:** Every symbolic decision emits a bit-for-bit reproducible Contrastive Proof Tree (winner score breakdown + why runner-ups did not fire), inspectable in the panel's `/connections` Model Debug Viewer. High-risk `lasting` actions require approval; `secret` attributes are stripped; `repeatPolicy` and `actTargets` prevent accidental double-acts (`docs/working/symbolic-connections-engine-plan.md`).
- **AI providers:** Local panel integrates a 27-provider MeritRouter engine in `/settings#ai-keys` (`docs/working/connections-scale-and-intelligence-plan.md`); `FluxIQ.local()` supports `anthropic` and `deepseek` directly (`README.md`); `teacherOnGap: "off"` runs strictly 0-LLM (`docs/working/symbolic-connections-engine-plan.md`).
- **Web Extension (Coming soon):** Unreleased (`0.1.0`, no store listing yet), targets Chrome/Edge 116+ and Firefox 128+, acts as a FluxNode client over `@fluxiq/sdk/client` and `@fluxiq/client-gateway-websocket`, mounts Core's shared chat (`@fluxiq/ui-components`), records flows, extracts lists with pagination, has no analytics/tracking, and sends page data only to the paired FluxIQ server (`FluxIQWebExtension/README.md`).
- **Install & License:** Source-available fair-code (`LICENSE.md`: free for personal, non-commercial, and internal business use; commercial/customer-facing/hosted/OEM requires a separate agreement). Not published on npm yet; build from source (`README.md`). Active Connections Engine development lives on `exp/connections`.
- **Vocabulary constraint:** `scripts/site-check.mjs` retires the word `policy` (whole word), `any model`, `patches the flow`, `learns from your demonstrations`, `execution grant`, and `$2`. Never use those strings in visible copy or metadata.

---

## Architecture & Design Decisions

- **Exact same color scheme & typography:** Keep `@theme` tokens in `src/app/globals.css` (`ink`, `panel`, `line`, `rule`, `edge`, `fg`, `soft`, `muted`, `dim`, `amber`, `amber-edge`, `amber-wash`, `amber-row`, `ok`) and local `Geist` + `Geist Mono` fonts.
- **Zero complex animations:** Delete `hero-demo/`, `why-fluxiq/savings/`, `how-it-works/tracks/`, `vision/app/`, `parts/` animated loop files, `paper/page-stack.tsx`, `ui/use-loop-clock.ts`, `ui/reveal.tsx`, and scroll-reveal keyframes in `globals.css`. Every page section is a pure Server Component; only `AnalyticsNotice` remains a Client Component.
- **Preserved routes & anchors:** Keep `/`, `/extension/`, `/privacy/`, `/terms/` and section IDs (`#why`, `#how-it-works`, `#framework`, `#vision`, `#paper`, `#status`) so all links and `site-check.mjs` rules remain valid. Add `https://github.com/aidens113/FluxIQ/tree/exp/connections` to `ALLOWED_HREFS`.

---

## Worker Briefs

### Brief: top-sections
- Repository: this repository
- Model/Tier: Gemini 4 Neon (Medium) — Standard `worker`
- Task: Build the static, animation-free Hero (`src/components/hero/`) and Why FluxIQ (`src/components/why-fluxiq/`) sections and their content files (`src/content/hero.ts`, `src/content/why.ts`) reflecting FluxIQ's `exp/connections` symbolic-first model.
- Required reads: This document's `Current State` and `Verified Product Claims & Sources`; `src/app/globals.css`; `src/content/types.ts`; `src/content/links.ts`; `src/content/paper.ts`; `src/components/ui/container.tsx`; `src/components/ui/page-section.tsx`; `src/components/ui/section-title.tsx`; `src/components/ui/link-button.tsx`; `src/components/ui/point-grid.tsx`.
- Owns (may edit): `src/content/hero.ts`, `src/content/why.ts`, `src/components/hero/**`, `src/components/why-fluxiq/**`.
- Must not touch: `src/app/**`, `src/content/types.ts`, `src/content/links.ts`, `src/components/ui/**`, any other section, `scripts/`, `docs/working/site-simplification.md`, or Git.
- Definition of done: Clean static Server Components (zero `"use client"`, zero animations/timers), one exported component per `.tsx` file, under 300 lines per file, no retired phrases (especially no whole word `policy` or `any model`), exact brand tokens, `Hero` has `execution-summary.tsx` + `paper-banner.tsx`, `WhyFluxIQ` has `comparison-table.tsx` + 4-point `PointGrid`, responsive at 375px and 1440px.
- Report to: `docs/working/site-simplification/reports/top-sections.md`

### Brief: core-sections
- Repository: this repository
- Model/Tier: Gemini 4 Neon (Medium) — Standard `worker`
- Task: Build the static, animation-free How It Works (`#how-it-works`: 4-layer symbolic knowledge model + 4-step deterministic execution loop) and Architecture/Parts (`#framework`: 3-card ecosystem overview + static `FluxIQ.local()` code example) sections and their content files (`src/content/how-it-works.ts`, `src/content/parts.ts`).
- Required reads: This document's `Current State` and `Verified Product Claims & Sources`; `src/app/globals.css`; `src/content/types.ts`; `src/content/links.ts`; `src/components/ui/page-section.tsx`; `src/components/ui/section-title.tsx`; `src/components/ui/text-link.tsx`.
- Owns (may edit): `src/content/how-it-works.ts`, `src/content/parts.ts`, `src/components/how-it-works/**`, `src/components/parts/**`.
- Must not touch: `src/app/**`, `src/content/types.ts`, `src/content/links.ts`, `src/components/ui/**`, any other section, `scripts/`, `docs/working/site-simplification.md`, or Git.
- Definition of done: Clean static Server Components (zero `"use client"`, zero animations/timers), one exported component per `.tsx` file, under 300 lines per file, no retired phrases (never use whole word `policy` or `any model`), exact brand tokens, `HowItWorks` has `layer-stack.tsx` + `execution-steps.tsx`, `Parts` has `ecosystem-grid.tsx` + `code-snippet.tsx`, responsive at 375px and 1440px with `min-w-0` and clean horizontal scroll on code blocks.
- Report to: `docs/working/site-simplification/reports/core-sections.md`

### Brief: lower-and-extension
- Repository: this repository
- Model/Tier: Gemini 4 Neon (Medium) — Standard `worker`
- Task: Build the static, animation-free Vision (`#vision`), Paper (`#paper`), Status (`#status`), Closing CTA, and Extension (`/extension/`) sections plus updated copy in `src/content/vision.ts`, `src/content/paper.ts`, `src/content/status.ts`, `src/content/closing-cta.ts`, `src/content/extension.ts`, and `src/content/terms.ts`.
- Required reads: This document's `Current State` and `Verified Product Claims & Sources`; `src/app/globals.css`; `src/content/types.ts`; `src/content/links.ts`; `src/content/terms.ts`; `src/components/ui/page-section.tsx`; `src/components/ui/section-title.tsx`; `src/components/ui/link-button.tsx`; `src/components/ui/text-link.tsx`; `src/components/ui/point-grid.tsx`; `src/components/ui/tone-class.ts`; `src/components/status/status-icon.tsx`; `src/components/extension/side-panel-sketch.tsx`.
- Owns (may edit): `src/content/vision.ts`, `src/content/paper.ts`, `src/content/status.ts`, `src/content/closing-cta.ts`, `src/content/extension.ts`, `src/content/terms.ts`, `src/components/vision/**`, `src/components/paper/**`, `src/components/status/**`, `src/components/closing-cta/**`, `src/components/extension/**`.
- Must not touch: `src/app/**`, `src/content/types.ts`, `src/content/links.ts`, `src/content/privacy.ts`, `src/components/ui/**`, any other section, `scripts/`, `docs/working/site-simplification.md`, or Git.
- Definition of done: Clean static Server Components (zero `"use client"`, zero animations/timers), one exported component per `.tsx` file, under 300 lines per file, no retired phrases (never use whole word `policy` or `any model`), exact brand tokens. `Paper` shows static cover image (`/papers/fluxiq-technical-vision-v0.9-cover.webp`) + static numbered contents list + download CTA; `Vision` shows clean static 4-stage roadmap; `Status` reflects `exp/connections` (source build, 27-provider MeritRouter / Anthropic & DeepSeek / 0-LLM mode, Node 22+ & Rust `@fluxiq/fxkm`, fair-code license); `Extension` reflects FluxNode client + shared chat + multi-provider panel; `terms.ts` removes references to the removed animated savings/RoofLeads examples.
- Report to: `docs/working/site-simplification/reports/lower-and-extension.md`

---

## Work Ledger

### 2026-12-29 — Discovery and static redesign architecture
- Agent: supervisor
- Changed: `docs/working/site-simplification.md`
- Why: Audited `FluxIQWebsite` and `FluxIQ` (`exp/connections` @ `8ca3f7c`) to lock the animation-free static architecture, verified product claims, and disjoint worker briefs.
- Validation: `node scripts/structure-audit.mjs && node scripts/working-docs-audit.mjs` -> `structure: passed (157 files)`, `working-docs: passed (6 documents)`.
- Outcome: Accepted
- Follow-up: Remove complex animation trees, lock shared types/links/styles/checks, and dispatch the 3 parallel workers.

### 2026-12-29 — Static rebuild, animation removal, and full validation
- Agent: supervisor (with workers `top-sections`, `core-sections`, `lower-and-extension`)
- Changed: Removed `hero-demo/`, `why-fluxiq/savings/`, `how-it-works/tracks/`, `vision/app/`, animated `parts/` files, `paper/page-stack.tsx`, `ui/use-loop-clock.ts`, `ui/reveal.tsx`, `public/papers/pages/`; rebuilt all home and `/extension/` sections and copy for `exp/connections`; updated `globals.css`, `layout.tsx`, `page.tsx`, `site-check.mjs`, `docs/architecture/README.md`, `docs/working/README.md`.
- Why: Simplify getfluxiq.com into a clean, static, animation-free site using the same brand palette and aligned with the symbolic Connections Engine (`@fluxiq/fxkm`, 4-layer model, `FluxIQ.local()`, `defineEnvironment`, 27-provider MeritRouter).
- Validation: `pnpm check` -> `structure: passed (92 files)`, `working-docs: passed (7 documents)`, `biome: 91 files / 0 issues`, `tsc: 0 errors`; `pnpm test` -> `86/86 passed`; `pnpm build` -> 12 static routes exported; `pnpm test:site` -> `site-check: passed (131.2 KB gzip JS)`. Live Chrome DevTools rendering skipped (MCP disconnected).
- Outcome: Accepted
- Follow-up: Commit, merge `feat/static-redesign-connections` into `dev`, and push `dev` to `origin`.

---

## Open Questions

- None. Promotion from `dev` to `main` waits for explicit user approval per `AGENTS.md`.
