import { LINKS } from "./links";
import type { HomeSectionId, SiteLink, SplitTitle } from "./types";

/** An image served from public/, with its intrinsic size. */
export type PaperImage = { src: string; width: number; height: number; alt: string };

/** One of the paper's sections in the static contents list. */
export type PaperSection = {
  /** The paper's own section number, such as "02". */
  num: string;
  title: string;
  /** The PDF page where this section opens. */
  page: number;
};

export type PaperContent = {
  id: HomeSectionId;
  title: string;
  /** Draft status and date, shown under the cover. */
  edition: string;
  /** Format, length, and size, shown beside the download link. */
  format: string;
  eyebrow: string;
  /** The heading's lead, then the muted end. */
  heading: SplitTitle;
  /** Explains how Draft v0.9 relates to active exp/connections work. */
  note: string;
  /** What the paper covers, one line each, in order. */
  sections: readonly PaperSection[];
  link: SiteLink;
  cover: PaperImage;
  /** The one-line announcement above the home page headline. */
  banner: { tag: string; text: string; cta: string };
};

// The FluxIQ Technical Vision & Architecture draft v0.9 (October 2026), served
// from public/papers/. Section numbers and opening page numbers match the PDF.
export const PAPER: PaperContent = {
  id: "paper",
  title: "Technical Vision & Architecture",
  edition: "Draft v0.9 · October 2026",
  format: "PDF · 12 pages · 160 KB",
  eyebrow: "Read the paper",
  heading: { lead: "How FluxIQ cuts your AI bill,", muted: "in twelve pages." },
  note: "Draft v0.9 (October 2026) sets out FluxIQ’s thesis, adaptive verification, and economics of intelligence, while active work on exp/connections advances the symbolic Connections Engine.",
  sections: [
    { num: "01", title: "Stop paying for reasoning you already did", page: 2 },
    { num: "02", title: "What exists today", page: 3 },
    { num: "03", title: "From intent to adaptation", page: 4 },
    { num: "04", title: "Verification that relaxes", page: 7 },
    { num: "05", title: "The economics of intelligence", page: 9 },
    { num: "06", title: "Generated applications & roadmap", page: 10 },
  ],
  link: LINKS.paper,
  cover: {
    src: "/papers/fluxiq-technical-vision-v0.9-cover.webp",
    width: 640,
    height: 828,
    alt: "Cover of the FluxIQ Technical Vision & Architecture paper, draft v0.9.",
  },
  banner: { tag: "New", text: "Vision paper, draft v0.9", cta: "Read it" },
};
