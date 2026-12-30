import { LINKS } from "./links";
import type { ActionLink } from "./types";

export type ClosingCtaContent = {
  heading: string;
  lede: string;
  actions: readonly ActionLink[];
};

// Sources: aidens113/FluxIQ public repository and exp/connections branch;
// Node 22+ local execution (README.md, packages/fluxiq/package.json).
export const CLOSING_CTA: ClosingCtaContent = {
  heading: "Stop paying AI to repeat what it already learned.",
  lede: "FluxIQ is source-available on GitHub. Build it locally on Node 22+ or inspect the symbolic Connections Engine on exp/connections.",
  actions: [
    { ...LINKS.coreRepo, label: "View on GitHub", variant: "primary" },
    { ...LINKS.connectionsBranch, label: "Explore exp/connections", variant: "ghost" },
  ],
};
