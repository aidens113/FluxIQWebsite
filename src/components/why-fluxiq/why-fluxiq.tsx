import { PageSection } from "@/components/ui/page-section";
import { PointGrid } from "@/components/ui/point-grid";
import { SectionTitle } from "@/components/ui/section-title";
import { WHY } from "@/content/why";
import { ComparisonTable } from "./comparison-table";

/** Why symbolic-first: comparison table and four core engineering guarantees. */
export function WhyFluxIQ() {
  return (
    <PageSection id={WHY.id} labelledBy="why-title">
      <div className="grid gap-6 md:grid-cols-2 md:items-end md:gap-x-16">
        <div className="min-w-0">
          <p className="mb-4 font-mono text-xs tracking-[0.08em] text-amber uppercase">{WHY.eyebrow}</p>
          <SectionTitle id="why-title">
            {WHY.title.lead} <span className="text-dim">{WHY.title.muted}</span>
          </SectionTitle>
        </div>
        <p className="max-w-[560px] text-base leading-relaxed text-muted md:mb-1 md:text-lg">{WHY.lede}</p>
      </div>
      <ComparisonTable />
      <PointGrid points={WHY.points} className="mt-14" />
    </PageSection>
  );
}
