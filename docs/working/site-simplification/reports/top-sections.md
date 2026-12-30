# Worker Report: top-sections

## Outcome
Done

## What changed and why
Rebuilt the Hero and Why FluxIQ sections and their content files as pure static Server Components reflecting FluxIQ Core's `exp/connections` symbolic-first architecture (`8ca3f7c`), with zero animations, timers, or client boundaries:

- `src/content/hero.ts` (edited): Updated `HERO` copy to the `exp/connections` symbolic-first positioning (`"Symbolic-first automation."` / `"AI only when something is new."`), lede covering `FluxNode`, cross-environment CPU-speed symbolic execution, and sparse Teacher LLM on genuine gaps, CTAs to `LINKS.coreRepo` (`"Get FluxIQ on GitHub"`) and `LINKS.connectionsBranch` (`"Explore exp/connections"`), and populated `HERO.summary` for the static 3-tier `ExecutionSummary` card (`Saved Flow Replay`, `Symbolic Core (@fluxiq/fxkm)`, `Teacher on Gap`) and guarantees strip (`Contrastive Proof Trees`, `Fail-Closed Safety`, `Domain-Neutral Core`).
- `src/components/hero/execution-summary.tsx` (created): Static card (`bg-panel border border-edge rounded-xl`) displaying the `FluxNode Run` header with `0 LLM · CPU speed` badge in `text-ok`, 3 static tier rows using `TONE_TEXT` and exact brand tokens, and the guarantees footer strip. Uses `min-w-0` and responsive wrapping so the monospace `teacherOnGap: "auto" | "off"` badge fits cleanly at 375 px.
- `src/components/hero/hero.tsx` (edited): Replaced the removed animated `HeroDemo` with `ExecutionSummary` inside `Container` in a responsive 1-to-2 column grid (`lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]`), keeping `PaperBanner`, `#hero-title`, lede, and CTA `LinkButton`s.
- `src/content/why.ts` (edited): Replaced the animated savings chart copy with `WHY` (`id: "why"`) containing `ComparisonRow[]` across the 5 required dimensions (`Routine runs`, `When an interface changes`, `Explainability`, `High-risk actions`, `Where it runs`) comparing Recorded scripts, LLM-only agents, and FluxIQ (`Symbolic-first`), plus 4 verified static `Point`s covering `@fluxiq/fxkm`, `teacherOnGap: "off" | "auto"` / MeritRouter / `FluxIQ.local()`, Contrastive Proof Trees (`/connections`), and verified distillation (`StateDiff`, Static Knowledge Verifier, Offline State Engine).
- `src/components/why-fluxiq/comparison-table.tsx` (created): Static responsive comparison component — stacked cards below `md` and a 4-column semantic `<table>` from `md` up, highlighting FluxIQ with `bg-amber-row`, `border-amber-edge`, `bg-amber-wash`, and `text-amber`, with `min-w-0` throughout.
- `src/components/why-fluxiq/why-fluxiq.tsx` (edited): Replaced `SavingsCard` and `ValuePoints` with `ComparisonTable` and shared `PointGrid`.
- `src/components/why-fluxiq/value-icon.tsx` and `src/components/why-fluxiq/value-points.tsx` (deleted): Removed unused components replaced by `PointGrid`.
- `src/components/hero/paper-banner.tsx` (kept unchanged): Preserved pure Server Component contract linking `PAPER.link` with `PAPER.banner`.

## Commands run and observed results
- `pnpm exec biome check src/content/hero.ts src/content/why.ts src/components/hero src/components/why-fluxiq` -> `Checked 7 files in 34ms. No fixes applied.` (exit 0)
- `Get-ChildItem -Path src/content/hero.ts, src/content/why.ts, src/components/hero, src/components/why-fluxiq -Recurse -File | Select-String -Pattern '\bpolicy\b|any model|patches the flow|learns from your demonstrations|execution grant|\$2|lorem|todo|use client' -CaseSensitive:$false` -> no matches (exit 0)
- `node scripts/structure-audit.mjs` -> `structure: passed (88 files)` (exit 0)
- `pnpm exec tsc --noEmit` -> exit 1 due only to pre-existing/unowned files (`src/app/layout.tsx` awaiting `next typegen`, plus `src/components/how-it-works/how-it-works.tsx` and `src/components/parts/parts.tsx` owned by parallel worker `core-sections`); 0 TypeScript errors in any file owned by `top-sections`.
- Line-count check on owned files: `src/content/hero.ts` (46), `src/content/why.ts` (107), `src/components/hero/execution-summary.tsx` (55), `src/components/hero/hero.tsx` (38), `src/components/hero/paper-banner.tsx` (33), `src/components/why-fluxiq/comparison-table.tsx` (101), `src/components/why-fluxiq/why-fluxiq.tsx` (24).

## Not verified
- `pnpm build`, `next typegen`, `pnpm test:site`, and rendered browser inspection at 375 px / 1440 px were not run (forbidden by brief; left for lead after parallel workers integrate).

## Open questions or contradictions found
- None.
