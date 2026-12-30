# Report: core-sections

## Outcome

Done

## What changed and why

Rebuilt the How It Works (`#how-it-works`) and Architecture / Parts (`#framework`) sections as pure static Server Components with zero client directives, timers, or animations, updated to FluxIQ Core's `exp/connections` symbolic Connections Engine model and grounded in `docs/working/site-simplification.md` and `D:\FluxIQ_Connections_Experimental\README.md`.

- `src/content/how-it-works.ts` (120 lines): Replaced the old animated tracks copy with verified copy for the four-layer symbolic knowledge model (`L1 Global Model`, `L2 Environment-Class Packs`, `L2.5 Workspace Learned Layer`, `L3 Run Working Memory`), Contrastive Proof Trees note, and four-step deterministic execution loop (`01 Declare a FluxNode` through `04 Verify & distill`).
- `src/components/how-it-works/layer-stack.tsx` (65 lines): Added static `LayerStack` displaying the four-layer knowledge hierarchy backed by `@fluxiq/fxkm`, with mono layer tags, tone-colored scope badges, concise verified fact chips, and an editorial hairline frame.
- `src/components/how-it-works/execution-steps.tsx` (29 lines): Added static `ExecutionSteps` rendering the 4-step numbered pipeline (`lg:grid-cols-4` on desktop, `sm:grid-cols-2` on tablet, stacked on phone) with `min-w-0` cards.
- `src/components/how-it-works/how-it-works.tsx` (26 lines): Replaced the deleted `RedesignTracks`/`BenefitPoints` imports with `LayerStack` and `ExecutionSteps` under `#how-it-works`.
- `src/content/parts.ts` (123 lines): Replaced the old pairing-loop mock copy with verified copy for the three ecosystem cards (`FluxIQ Core & @fluxiq/fxkm`, `@fluxiq/sdk & Custom Environments`, `Web Extension` with `Coming soon`) and the embedded `shop-local.mjs` SDK example grounded in Core's `README.md`.
- `src/components/parts/ecosystem-grid.tsx` (47 lines): Added static `EcosystemGrid` rendering the three equal-height cards (`bg-panel border border-rule rounded-xl p-6`, `min-w-0`) with `TextLink` destinations from `LINKS`.
- `src/components/parts/code-snippet.tsx` (47 lines): Added static `CodeSnippet` dark code panel (`shop-local.mjs`, `Embedded · Node 22+`) with `overflow-x-auto` and `min-w-0` wrappers so long lines scroll cleanly on 375px viewports without horizontal overflow.
- `src/components/parts/parts.tsx` (26 lines): Replaced the deleted `LoopStage` import with `EcosystemGrid` and `CodeSnippet` under `#framework`.

## Commands run and observed results

- `pnpm exec biome check src/content/how-it-works.ts src/content/parts.ts src/components/how-it-works src/components/parts` -> `Checked 8 files in 8ms. No fixes applied.` (exit code 0)
- `node scripts/structure-audit.mjs` -> `structure: passed (92 files)` (exit code 0)
- `pnpm exec tsc --noEmit` -> exit code 1 with only one unrelated error outside owned files: `src/app/layout.tsx(44,50): error TS2304: Cannot find name 'LayoutProps'.` (expected because `next typegen` was intentionally not run per brief); zero TypeScript errors in any owned file.
- PowerShell line-count and retired-word/client/animation scan across all 8 owned files -> all files 26–123 lines; `Retired-words and client/animation scan: CLEAN (0 hits)` (exit code 0).

## Not verified

- `pnpm build`, `next typegen`, `pnpm test:site`, and live browser inspection at 375px / 1440px (brief prohibits running `pnpm build` or `next typegen`; lead runs full build, site-check, and visual verification after integrating all parallel workers).

## Open questions or contradictions found

- Note: `AGENTS.md` lists local Core path as `F:\!FluxIQ`, while on this machine the Connections Engine checkout was located at `D:\FluxIQ_Connections_Experimental` (used read-only to verify the `shop-local.mjs` `FluxIQ.local()` / `defineEnvironment` / `defineFluxNode` snippet). No contradictions with `Verified Product Claims & Sources`.
