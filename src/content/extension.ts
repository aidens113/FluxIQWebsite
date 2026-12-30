import { LINKS } from "./links";
import type { ExtensionContent } from "./types";

// Sources (aidens113/FluxIQWebExtension exp/connections & aidens113/FluxIQ
// exp/connections @ 8ca3f7c): unreleased 0.1.0 targeting Chrome, Edge 116+,
// and Firefox 128+; FluxNode client over @fluxiq/sdk/client and
// @fluxiq/client-gateway-websocket; mounts Core's shared chat via
// @fluxiq/ui-components; records Flows and extracts paginated lists; refuses
// ambiguous targets instead of guessing; zero analytics or tracking, sending
// page data only to the paired FluxIQ server; pairs with FluxIQ's local panel
// and its 27-provider MeritRouter (or 0-LLM mode). The side-panel sketch is
// illustrative; its Flow names are invented.
export const EXTENSION: ExtensionContent = {
  kicker: "FluxIQ Web Extension · Coming soon",
  notice: {
    title: "Not released yet.",
    body: "The extension (0.1.0) is in active development for Chrome, Edge (116+), and Firefox (128+). There is no store listing or download yet. Follow along on GitHub, where the source is public.",
  },
  title: { lead: "Do it once in your browser.", muted: "Never do it by hand again." },
  lede: "A FluxNode client over @fluxiq/sdk/client and WebSocket. Record a Flow, extract paginated lists, or use Core’s shared chat — FluxIQ replays it deterministically on the real page, calling an LLM only on genuine gaps.",
  actions: [
    { ...LINKS.extensionRepo, label: "View on GitHub", variant: "primary" },
    { label: "How it pairs", href: "#setup", external: false, variant: "ghost" },
  ],
  panel: {
    tabs: ["Chat", "Automations"],
    connection: "paired",
    items: [
      { name: "Export weekly orders", detail: "replayed · 0 LLM calls", tone: "ok" },
      { name: "Competitor price list", detail: "extracted · 3 pages", tone: "neutral" },
    ],
    runLabel: "Run",
    record: "Record a new Flow",
    extract: "Extract data from this page",
    caption: "Sketch of the side panel, not a screenshot.",
  },
  features: {
    id: "features",
    title: "What it’s built to do",
    points: [
      {
        title: "Records Flows & shared chat",
        body: "Captures clicks, typing, dropdowns, scrolling, tab switches, and uploads to review and save, and mounts Core’s shared chat (@fluxiq/ui-components).",
      },
      {
        title: "Extracts lists across pages",
        body: "Point at one product, listing, or row. It finds the repeating items and follows pagination links cleanly.",
      },
      {
        title: "Refuses ambiguous targets",
        body: "If a page changes and an element cannot be matched with confidence, it stops and reports the gap instead of clicking the wrong target.",
      },
      {
        title: "Zero analytics or tracking",
        body: "No telemetry and no third-party trackers. Page data goes only over @fluxiq/client-gateway-websocket to the FluxIQ server you pair with.",
      },
    ],
  },
  setup: {
    id: "setup",
    title: "It works with FluxIQ, not instead of it.",
    lede: "The extension connects as a FluxNode client over @fluxiq/sdk/client and @fluxiq/client-gateway-websocket. FluxIQ Core runs on your machine, compiling, storing, and verifying Flows. Until release, developers can build both from source.",
    steps: [
      "Run FluxIQ locally on Node 22+ with its control panel.",
      "Build the extension from source and load it unpacked in Chrome, Edge (116+), or Firefox (128+).",
      "Click Connect and approve the pairing code in FluxIQ to link the WebSocket gateway.",
      "Optionally configure a Teacher LLM from 27 providers via MeritRouter in the panel, or run in 0-LLM mode.",
    ],
  },
};
