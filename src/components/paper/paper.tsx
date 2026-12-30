import { LinkButton } from "@/components/ui/link-button";
import { PageSection } from "@/components/ui/page-section";
import { SectionTitle } from "@/components/ui/section-title";
import { PAPER } from "@/content/paper";
import { PaperCard } from "./paper-card";

/** The Technical Vision & Architecture paper: static cover, contents list, and PDF download. */
export function Paper() {
  return (
    <PageSection id={PAPER.id} labelledBy="paper-title">
      <PaperCard
        intro={
          <>
            <p className="mb-4 font-mono text-xs tracking-[0.08em] text-amber uppercase">{PAPER.eyebrow}</p>
            <SectionTitle id="paper-title">
              {PAPER.heading.lead} <span className="text-dim">{PAPER.heading.muted}</span>
            </SectionTitle>
            <p className="mt-4 max-w-[600px] text-[15px] leading-[1.6] text-muted">{PAPER.note}</p>
          </>
        }
        actions={
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4.5">
            <LinkButton action={{ ...PAPER.link, variant: "primary" }} />
            <span className="text-center font-mono text-xs text-dim sm:text-left">{PAPER.format}</span>
          </div>
        }
      />
    </PageSection>
  );
}
