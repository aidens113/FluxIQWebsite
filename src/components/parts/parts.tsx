import { PageSection } from "@/components/ui/page-section";
import { SectionTitle } from "@/components/ui/section-title";
import { PARTS } from "@/content/parts";
import { CodeSnippet } from "./code-snippet";
import { EcosystemGrid } from "./ecosystem-grid";

/** Architecture: domain-neutral core, pluggable environments, and an embedded quick start. */
export function Parts() {
  const { lead, muted } = PARTS.title;

  return (
    <PageSection id={PARTS.id} labelledBy="parts-title">
      <div className="grid gap-x-16 md:grid-cols-2 md:items-end">
        <div>
          <p className="mb-4 font-mono text-xs tracking-[0.08em] text-amber uppercase">{PARTS.eyebrow}</p>
          <SectionTitle id="parts-title">
            {lead} <span className="text-dim">{muted}</span>
          </SectionTitle>
        </div>
        <p className="mt-3.5 text-[15.5px] leading-[1.55] text-muted md:mt-0 md:mb-1 md:text-lg">{PARTS.lede}</p>
      </div>
      <EcosystemGrid />
      <CodeSnippet />
    </PageSection>
  );
}
