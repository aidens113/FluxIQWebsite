import { LINKS } from "./links";
import type { HomeSectionId, SiteLink, SplitTitle } from "./types";

/** Which static icon a status item shows. */
export type StatusIconName = "install" | "key" | "machine" | "license";

export type StatusItem = {
  label: string;
  icon: StatusIconName;
  /** The tile's line, from `md` up. */
  body: string;
  /** The shorter line in the phone's list. */
  short: string;
  /** An optional link after the line. */
  link?: SiteLink;
};

export type StatusContent = {
  id: HomeSectionId;
  eyebrow: string;
  /** The heading's lead, then the muted end. */
  heading: SplitTitle;
  items: readonly StatusItem[];
  /** The button beside the heading (below the list on the phone). */
  repo: SiteLink;
};

// Sources: aidens113/FluxIQ (exp/connections @ 8ca3f7c) — fluxiq 0.94.0 built
// from source, not on npm yet (README.md, packages/fluxiq/package.json);
// 27-provider MeritRouter in local panel /settings#ai-keys
// (docs/working/connections-scale-and-intelligence-plan.md), Anthropic and
// DeepSeek in FluxIQ.local() (README.md), teacherOnGap: "off" for 0-LLM
// execution (docs/working/symbolic-connections-engine-plan.md); Node 22+ and
// Rust @fluxiq/fxkm engine (packages/fxkm/); extension targets Chrome, Edge
// (116+), and Firefox (128+) (FluxIQWebExtension/README.md); fair-code license
// in LICENSE.md.
export const STATUS: StatusContent = {
  id: "status",
  eyebrow: "Status",
  heading: { lead: "Early,", muted: "and built in the open." },
  items: [
    {
      label: "Install",
      icon: "install",
      body: "Build from source (fluxiq 0.94.0); not on npm yet. Active Connections Engine work is on exp/connections.",
      short: "Build from source (0.94.0); not on npm yet. Active work on exp/connections.",
      link: { ...LINKS.connectionsBranch, label: "Browse branch" },
    },
    {
      label: "AI providers",
      icon: "key",
      body: 'Optional Teacher LLM on gaps. Local panel supports 27 providers via MeritRouter; FluxIQ.local() supports Anthropic and DeepSeek, or set teacherOnGap: "off" for 0-LLM execution.',
      short:
        'Optional Teacher LLM: 27 providers via MeritRouter, Anthropic/DeepSeek in local(), or teacherOnGap: "off".',
    },
    {
      label: "Runs on",
      icon: "machine",
      body: "Your machine. Node 22+ with the Rust @fluxiq/fxkm engine; the extension targets Chrome, Edge (116+), and Firefox (128+) (coming soon).",
      short: "Your machine. Node 22+ and Rust @fluxiq/fxkm. Extension coming soon.",
    },
    {
      label: "License",
      icon: "license",
      body: "Fair-code. Free for personal, non-commercial, and internal business use.",
      short: "Fair-code. Free for personal, non-commercial, and internal use.",
      link: { ...LINKS.license, label: "Read the license" },
    },
  ],
  repo: { ...LINKS.coreRepo, label: "View on GitHub" },
};
