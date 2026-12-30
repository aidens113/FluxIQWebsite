import type { ReactNode } from "react";
import { PAPER } from "@/content/paper";
import { ContentsList } from "./contents-list";

export type PaperCardProps = {
  /** The eyebrow, heading, and context note. */
  intro: ReactNode;
  /** The download button and format line. */
  actions: ReactNode;
};

/** Static showcase card for the paper: crisp cover image beside the numbered contents and download link. */
export function PaperCard({ intro, actions }: PaperCardProps) {
  return (
    <div className="grid gap-8 rounded-2xl border border-rule bg-panel p-6 md:grid-cols-[260px_minmax(0,1fr)] md:items-center md:gap-10 md:p-10 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-14 lg:px-14 lg:py-12">
      <figure className="mx-auto w-full max-w-[260px] md:mx-0 md:max-w-none">
        {/* biome-ignore lint/performance/noImgElement: static export serves pre-optimised WebP directly */}
        <img
          src={PAPER.cover.src}
          width={PAPER.cover.width}
          height={PAPER.cover.height}
          alt={PAPER.cover.alt}
          className="block h-auto w-full rounded-lg border border-edge"
        />
        <figcaption className="mt-3 text-center font-mono text-xs text-dim">{PAPER.edition}</figcaption>
      </figure>
      <div className="min-w-0">
        {intro}
        <ContentsList sections={PAPER.sections} />
        {actions}
      </div>
    </div>
  );
}
