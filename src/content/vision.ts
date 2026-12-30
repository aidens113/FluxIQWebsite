import type { HomeSectionId, SplitTitle, Tone } from "./types";

/** One stage of the public roadmap. */
export type VisionRoadmapStage = {
  /** Display index, such as "01". */
  step: string;
  /** Horizon label: Now, Next, Then, or Later. */
  stage: string;
  /** Short title for the stage. */
  title: string;
  /** Concise description of what this stage covers. */
  body: string;
  tone: Tone;
};

export type VisionContent = {
  id: HomeSectionId;
  eyebrow: string;
  title: SplitTitle;
  lede: string;
  roadmap: readonly VisionRoadmapStage[];
  /** Notes clearly what is active today versus future direction. */
  caption: string;
};

// Sources: aidens113/FluxIQ (exp/connections @ 8ca3f7c) — symbolic Connections
// Engine, @fluxiq/fxkm Rust mmap engine, defineEnvironment, @fluxiq/visual-adapter,
// and real-web symbolic lab (docs/working/symbolic-connections-engine-plan.md,
// docs/working/real-web-symbolic-lab-loop.md, packages/flux-visual-adapter/package.json).
// Cloud hosting and outcome-driven application generation are future roadmap
// stages (Technical Vision & Architecture draft v0.9, sections 9–10).
export const VISION: VisionContent = {
  id: "vision",
  eyebrow: "Where it’s going",
  title: { lead: "From single tasks", muted: "to self-maintaining software." },
  lede: "FluxIQ is built in layers: starting with a domain-neutral symbolic Connections Engine today, expanding across environments and cloud hosting, and moving toward software that builds and maintains its own Flows within budget.",
  roadmap: [
    {
      step: "01",
      stage: "Now",
      title: "Symbolic Connections Engine & Web Lab",
      body: "Domain-neutral 4-layer symbolic knowledge model, the @fluxiq/fxkm Rust mmap engine, and real-web symbolic lab runs on exp/connections.",
      tone: "ok",
    },
    {
      step: "02",
      stage: "Next",
      title: "Official Environment Packs & Release",
      body: "First npm packages, Web Extension release, and the official web environment pack built on defineEnvironment.",
      tone: "attention",
    },
    {
      step: "03",
      stage: "Then",
      title: "Multi-Environment & Cloud Deployment",
      body: "Desktop, mobile, and API environments, visual targets via @fluxiq/visual-adapter, and hosted Flows on @fluxiq/cloud.",
      tone: "neutral",
    },
    {
      step: "04",
      stage: "Later",
      title: "Outcome-Driven Applications",
      body: "Complete applications — screens, data, and self-repairing Flows — assembled and maintained within the budget you set.",
      tone: "neutral",
    },
  ],
  caption:
    "Active development is on the Now stage (exp/connections). Later stages describe direction, not shipped features.",
};
