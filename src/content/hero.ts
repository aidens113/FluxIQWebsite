import { LINKS } from "./links";
import type { HeroContent } from "./types";

// Sources (FluxIQ Core exp/connections @ 8ca3f7c):
// - FluxNode, defineEnvironment, FluxIQ.local(): README.md, packages/contracts/src/environment-nodes/
// - 3-tier execution loop, @fluxiq/fxkm, K3 logic, learned GBDT ranker, reusable subflows,
//   teacherOnGap ("auto" | "off"), Contrastive Proof Trees, fail-closed safety, domain-neutral core:
//   docs/working/symbolic-connections-engine-plan.md, docs/working/connections-scale-and-intelligence-plan.md,
//   docs/working/hierarchical-subgoal-subflow-learning.md, packages/fxkm/
export const HERO: HeroContent = {
  title: { lead: "Symbolic-first automation.", muted: "AI only when something is new." },
  lede: "Declare a task as a FluxNode and run it across web, desktop, mobile, or API environments at CPU speed. Saved Flows replay deterministically, local symbolic inference handles what changes, and an optional Teacher LLM steps in only on a genuine knowledge gap.",
  actions: [
    { ...LINKS.coreRepo, label: "Get FluxIQ on GitHub", variant: "primary" },
    { ...LINKS.connectionsBranch, label: "Explore exp/connections", variant: "ghost" },
  ],
  summary: {
    label: "FluxNode Run",
    status: "0 LLM · CPU speed",
    tiers: [
      {
        tier: "Tier 1",
        title: "Saved Flow Replay",
        detail: "Compiled Flows replay deterministically from local state with zero model calls.",
        badge: "$0.00",
        tone: "ok",
      },
      {
        tier: "Tier 2",
        title: "Symbolic Core (@fluxiq/fxkm)",
        detail: "Sub-ms mmap lookup, K3 logic, learned GBDT ranker, and parameterized reusable subflows.",
        badge: "0 LLM",
        tone: "ok",
      },
      {
        tier: "Tier 3",
        title: "Teacher on Gap",
        detail:
          "Fires only on an unknown KnowledgeGap, verifies the causal StateDiff, and distills it back to local knowledge.",
        badge: 'teacherOnGap: "auto" | "off"',
        tone: "attention",
      },
    ],
    guarantees: ["Contrastive Proof Trees", "Fail-Closed Safety", "Domain-Neutral Core"],
  },
};
