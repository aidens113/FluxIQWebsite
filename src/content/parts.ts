import { LINKS } from "./links";
import type { HomeSectionId, SiteLink, SplitTitle } from "./types";

/** One architectural card in the ecosystem grid. */
export type EcosystemCard = {
  zone: string;
  zoneTag?: string;
  title: string;
  body: string;
  highlights: readonly string[];
  link: SiteLink;
};

/** The static embedded SDK code example shown beneath the ecosystem grid. */
export type CodeSnippetContent = {
  eyebrow: string;
  caption: string;
  filename: string;
  badge: string;
  code: string;
  footer: { firstRun: string; secondRun: string };
};

export type PartsSectionContent = {
  id: HomeSectionId;
  eyebrow: string;
  title: SplitTitle;
  lede: string;
  cards: readonly EcosystemCard[];
  snippet: CodeSnippetContent;
};

// Sources: aidens113/FluxIQ (exp/connections @ 8ca3f7c) — README.md,
// packages/fluxiq/package.json, packages/fxkm/, packages/sdk/,
// packages/flux-visual-adapter/package.json,
// docs/working/connections-scale-and-intelligence-plan.md;
// aidens113/FluxIQWebExtension (exp/connections) — README.md.
export const PARTS: PartsSectionContent = {
  id: "framework",
  eyebrow: "Architecture",
  title: { lead: "Domain-neutral core.", muted: "Plug in any environment." },
  lede: "FluxIQ Core has zero web or DOM assumptions. Embed it inside one Node.js 22+ process with FluxIQ.local(), or run multi-process with fluxiq dev, the local control panel, and remote clients.",
  cards: [
    {
      zone: "On your machine · Node 22+",
      title: "FluxIQ Core & @fluxiq/fxkm",
      body: "The domain-neutral Connections Engine backed by the Rust napi-rs mmap knowledge engine, Offline State Engine, and SQLite. Includes the local panel with Automation Studio, a 27-provider MeritRouter in /settings#ai-keys, and the /connections Model Debug Viewer.",
      highlights: ["Rust mmap store", "27-provider MeritRouter", "/connections viewer"],
      link: { ...LINKS.coreRepo, label: "View Core on GitHub" },
    },
    {
      zone: "Embedded or server",
      title: "@fluxiq/sdk & Custom Environments",
      body: "Run single-process with FluxIQ.local() or connect remotely via FluxIQ.connect(). Declare targets with defineEnvironment, execute pinned Flows, test offline with createTestEnvironmentClient, fine-tune client KnowledgePacks, or pair visual targets with @fluxiq/visual-adapter.",
      highlights: ["FluxIQ.local()", "defineEnvironment", "@fluxiq/visual-adapter"],
      link: { ...LINKS.connectionsBranch, label: "Explore exp/connections" },
    },
    {
      zone: "In your browser",
      zoneTag: "Coming soon",
      title: "Web Extension",
      body: "Chrome/Edge (116+) and Firefox (128+) FluxNode client connecting over @fluxiq/client-gateway-websocket. Mounts Core's shared chat (@fluxiq/ui-components), records flows, and extracts paginated lists with no analytics or third-party tracking.",
      highlights: ["Chrome/Edge 116+", "Firefox 128+", "WebSocket client"],
      link: { ...LINKS.extensionPage, label: "More about the extension" },
    },
  ],
  snippet: {
    eyebrow: "Embedded quick start",
    caption: "One Node.js file—no daemon or pairing. Switch FluxIQ.local() to FluxIQ.connect() for fluxiq dev.",
    filename: "shop-local.mjs",
    badge: "Embedded · Node 22+",
    code: [
      'import { FluxIQ, defineEnvironment, defineFluxNode, environmentNodeId, z } from "@fluxiq/sdk";',
      "",
      "// 1. Describe any environment: attributes, identity, and actions.",
      "const shop = defineEnvironment({",
      '  id: "shop",',
      '  runtime: "shop",',
      '  title: "Small shop",',
      "  attributes: {",
      "    type: { weight: 10 },",
      "    text: { weight: 60 },",
      "    name: { weight: 30, showToModel: false },",
      "  },",
      '  identity: { idFrom: ["type", "name"] },',
      "  actions: {",
      '    click: { description: "Click a link.", params: z.object({ target: environmentNodeId() }) },',
      '    buy: { description: "Click a Buy button.", params: z.object({ target: environmentNodeId() }), lasting: "money" },',
      "  },",
      "});",
      "",
      "// 2. Declare the task as a FluxNode with explicit scope and check.",
      "const buyMug = defineFluxNode({",
      '  name: "shop.buy-mug",',
      "  runtime: shop.runtime,",
      '  goal: "Buy one Coffee mug, then go back to the shop home page.",',
      '  start: "home",',
      '  scope: { acts: ["money"] },',
      "  outputs: z.any(),",
      '  check: ({ outputs }) => outputs.acts?.length === 1 || "expected one purchase",',
      "});",
      "",
      "// 3. Start FluxIQ embedded in this Node 22+ process.",
      "const apiKey = process.env.ANTHROPIC_API_KEY;",
      "const fluxiq = await FluxIQ.local({",
      '  dataDir: "./.fluxiq",',
      '  model: apiKey ? { provider: "anthropic", apiKey } : undefined,',
      "  environments: [{ environment: shop, capture, perform }],",
      "});",
      "",
      "try {",
      "  const first = await fluxiq.run(buyMug, {});",
      "  const second = await fluxiq.run(buyMug, {});",
      "} finally {",
      "  await fluxiq.close();",
      "}",
    ].join("\n"),
    footer: {
      firstRun: "Run 1: saves compiled Flow to ./.fluxiq",
      secondRun: "Run 2: achieved · replayed · 0 LLM calls",
    },
  },
};
