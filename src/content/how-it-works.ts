import type { HomeSectionId, SplitTitle, Tone } from "./types";

/** One layer in FluxIQ's four-layer symbolic knowledge model. */
export type KnowledgeLayer = {
  id: string;
  title: string;
  scope: string;
  tone: Tone;
  body: string;
  facts: readonly string[];
};

/** One stage in FluxIQ's deterministic execution pipeline. */
export type ExecutionStep = {
  number: string;
  title: string;
  tag: string;
  tone: Tone;
  body: string;
};

export type HowItWorksContent = {
  id: HomeSectionId;
  eyebrow: string;
  title: SplitTitle;
  lede: string;
  layersHeader: { label: string; runtime: string };
  layers: readonly KnowledgeLayer[];
  proofNote: { label: string; body: string };
  stepsHeader: { label: string; meta: string };
  steps: readonly ExecutionStep[];
};

// Sources: aidens113/FluxIQ (exp/connections @ 8ca3f7c) —
// docs/working/symbolic-connections-engine-plan.md,
// docs/working/connections-scale-and-intelligence-plan.md,
// docs/working/hierarchical-subgoal-subflow-learning.md,
// docs/working/real-web-symbolic-lab-loop.md, packages/fxkm/.
export const HOW_IT_WORKS: HowItWorksContent = {
  id: "how-it-works",
  eyebrow: "The new model",
  title: { lead: "Four layers of knowledge.", muted: "One deterministic loop." },
  lede: "The Connections Engine pairs a four-layer symbolic model with @fluxiq/fxkm—a Rust zero-copy mmap store—so actions resolve locally in sub-millisecond time and escalate only on real knowledge gaps.",
  layersHeader: {
    label: "Symbolic knowledge model",
    runtime: "@fluxiq/fxkm · Rust napi-rs mmap",
  },
  layers: [
    {
      id: "L1",
      title: "Global Model",
      scope: "Read-only · Shared",
      tone: "neutral",
      body: "Over 230k+ normalized facts and 141k+ lexicon entries compiled from open sources (Schema.org, Open English WordNet, ConceptNet, VerbNet, WAI-ARIA, ISO) with zero cycles and zero contradictions.",
      facts: ["230k+ facts", "141k+ lexicon", "Zero cycles", "global-model.fxkm"],
    },
    {
      id: "L2",
      title: "Environment-Class Packs",
      scope: "Pluggable · @fluxiq/sdk",
      tone: "neutral",
      body: "Domain packs registered through defineEnvironment and fine-tunable via client KnowledgePacks—bringing typed Environment Nodes, weights, and actions without web or DOM assumptions in Core.",
      facts: ["defineEnvironment", "Client KnowledgePack", "Domain-neutral"],
    },
    {
      id: "L2.5",
      title: "Workspace Learned Layer",
      scope: "Persisted · SQLite",
      tone: "attention",
      body: "Persisted workspace rules, parameterized reusable subflows, and contrastive examples distilled from verified runs and validated by the Static Knowledge Verifier before saving.",
      facts: ["Reusable subflows", "Contrastive examples", "Verified rules"],
    },
    {
      id: "L3",
      title: "Run Working Memory",
      scope: "Ephemeral · Per run",
      tone: "ok",
      body: "Live Environment Nodes and state snapshots for the active run. Private ref handles and secret attributes are stripped automatically before local reasoning or an optional teacher step sees them.",
      facts: ["Stripped ref & secret", "Live Environment Nodes", "Ephemeral"],
    },
  ],
  proofNote: {
    label: "Contrastive Proof Trees",
    body: "Every symbolic decision emits a bit-for-bit reproducible proof tree—winner score breakdown plus why runner-ups did not fire—inspectable in /connections.",
  },
  stepsHeader: {
    label: "Deterministic execution loop",
    meta: '0-LLM replay · teacherOnGap: "auto" | "off"',
  },
  steps: [
    {
      number: "01",
      title: "Declare a FluxNode",
      tag: "FluxNode",
      tone: "neutral",
      body: "Define the goal, target runtime, allowed scope, and check function once in code. Any target—web, desktop, mobile, or API—plugs in with defineEnvironment.",
    },
    {
      number: "02",
      title: "Replay or solve locally",
      tag: "0 LLM calls",
      tone: "ok",
      body: "Compiled Flows replay deterministically with zero LLM calls. Otherwise, goals decompose into typed subgoals, reusing parameterized subflows with symbolic inference and a learned GBDT ranker at CPU speed.",
    },
    {
      number: "03",
      title: "Escalate only on gaps",
      tag: "KnowledgeGap",
      tone: "attention",
      body: 'Only on an unknown KnowledgeGap—after offline recordings and fail-closed explorable probes—does an optional Teacher LLM (teacherOnGap: "auto" | "off") take a targeted step. High-risk lasting actions require approval.',
    },
    {
      number: "04",
      title: "Verify & distill",
      tag: "L2.5 distill",
      tone: "ok",
      body: "Every teacher step is causally verified via StateDiff, checked by the Static Knowledge Verifier and Offline State Engine, and distilled into L2.5 so future runs stay local.",
    },
  ],
};
