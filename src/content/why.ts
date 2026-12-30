import type { HomeSectionId, Point, SplitTitle } from "./types";

export type ComparisonRow = {
  dimension: string;
  scripts: string;
  agents: string;
  fluxiq: string;
};

export type WhyContent = {
  id: HomeSectionId;
  eyebrow: string;
  title: SplitTitle;
  lede: string;
  comparison: {
    caption: string;
    columns: {
      dimension: string;
      scripts: string;
      agents: string;
      fluxiq: string;
      fluxiqTag: string;
    };
    rows: readonly ComparisonRow[];
  };
  points: readonly Point[];
};

// Sources (FluxIQ Core exp/connections @ 8ca3f7c):
// - @fluxiq/fxkm Rust mmap engine, 230k+ normalized facts, 141k+ lexicon entries, zero LLM imports in runtime/connections/:
//   docs/working/connections-scale-and-intelligence-plan.md, docs/working/symbolic-connections-engine-plan.md, packages/fxkm/
// - 3-tier execution, K3 logic, GBDT ranker, reusable subflows, teacherOnGap, StateDiff, Static Knowledge Verifier, Offline State Engine:
//   docs/working/hierarchical-subgoal-subflow-learning.md, docs/working/real-web-symbolic-lab-loop.md
// - Contrastive Proof Trees, /connections Model Debug Viewer, lasting action approval, secret stripping, actTargets:
//   docs/working/symbolic-connections-engine-plan.md
// - FluxIQ.local(), defineEnvironment, Node 22+, 27-provider MeritRouter, Anthropic/DeepSeek:
//   README.md, docs/working/connections-scale-and-intelligence-plan.md
export const WHY: WhyContent = {
  id: "why",
  eyebrow: "Why symbolic-first",
  title: { lead: "Keep the speed of code.", muted: "Spend AI only on real gaps." },
  lede: "Recorded scripts snap the moment a layout shifts. LLM-only agents bill you to re-derive the same steps on every run. FluxIQ executes locally with a Rust symbolic engine and calls an optional Teacher LLM only when local knowledge hits a genuine gap.",
  comparison: {
    caption: "Comparison of recorded scripts, LLM-only agents, and FluxIQ across five operational dimensions.",
    columns: {
      dimension: "Dimension",
      scripts: "Recorded scripts",
      agents: "LLM-only agents",
      fluxiq: "FluxIQ",
      fluxiqTag: "Symbolic-first",
    },
    rows: [
      {
        dimension: "Routine runs",
        scripts: "Fast and $0 per run, until anything changes.",
        agents: "Slow and billed per step, re-thinking the same steps on every run.",
        fluxiq: "Saved Flows replay at $0.00 and CPU speed via @fluxiq/fxkm with zero model calls.",
      },
      {
        dimension: "When an interface changes",
        scripts: "Breaks on brittle selectors and waits for a developer to rewrite it.",
        agents: "Re-plans from scratch on every run, spending tokens with no durable local rule.",
        fluxiq:
          "Re-orients locally with K3 logic, learned ranker, and subflows; Teacher LLM steps in only on an unknown KnowledgeGap and distills verified local knowledge.",
      },
      {
        dimension: "Explainability",
        scripts: "Raw selector failures with no structured reason why a match succeeded.",
        agents: "Opaque token sampling that can vary between identical runs.",
        fluxiq:
          "Bit-for-bit reproducible Contrastive Proof Trees showing why the winning action fired and why runner-ups did not.",
      },
      {
        dimension: "High-risk actions",
        scripts: "Executes blindly unless every guard is hand-coded up front.",
        agents: "Prompt instructions can drift or trigger duplicate irreversible actions.",
        fluxiq:
          "Fail-closed by default: lasting actions require approval, secret fields are stripped, and actTargets guards block accidental double-acts.",
      },
      {
        dimension: "Where it runs",
        scripts: "Usually tied to one browser driver or single platform API.",
        agents: "Mostly cloud-hosted loops built around browser screenshots or DOM dumps.",
        fluxiq:
          "Domain-neutral core runs embedded in Node 22+ via FluxIQ.local() or connected via defineEnvironment across web, desktop, mobile, and APIs.",
      },
    ],
  },
  points: [
    {
      title: "Sub-millisecond symbolic core",
      body: "Backed by @fluxiq/fxkm, a zero-copy Rust mmap engine over 230k+ normalized facts and 141k+ lexicon entries, with zero LLM imports in runtime/connections/.",
    },
    {
      title: "Strict 0-LLM mode available",
      body: 'Set teacherOnGap: "off" for strictly zero-LLM runs, or "auto" with 27 providers in the local MeritRouter panel and direct Anthropic or DeepSeek support in FluxIQ.local().',
    },
    {
      title: "Auditable proof on every step",
      body: "Every symbolic decision produces a Contrastive Proof Tree inspectable in the local /connections Model Debug Viewer — no black-box guesswork.",
    },
    {
      title: "Verified distillation, not drift",
      body: "When a Teacher step resolves a KnowledgeGap, FluxIQ verifies the causal StateDiff with its Static Knowledge Verifier and Offline State Engine before persisting local rules or subflows.",
    },
  ],
};
