import { PageSection } from "@/components/ui/page-section";
import { SectionTitle } from "@/components/ui/section-title";
import { VISION } from "@/content/vision";
import { RoadmapTimeline } from "./roadmap-timeline";

/** Where FluxIQ is heading: a static four-stage roadmap from Connections Engine to outcome-driven apps. */
export function Vision() {
  return (
    <PageSection id={VISION.id} labelledBy="vision-title">
      <div className="max-w-[680px]">
        <p className="mb-4 font-mono text-xs tracking-[0.08em] text-amber uppercase">{VISION.eyebrow}</p>
        <SectionTitle id="vision-title">
          {VISION.title.lead} <span className="text-dim">{VISION.title.muted}</span>
        </SectionTitle>
        <p className="mt-5 text-[16px] leading-[1.6] text-muted md:text-[17.5px]">{VISION.lede}</p>
      </div>
      <RoadmapTimeline stages={VISION.roadmap} className="mt-10 md:mt-12" />
      <p className="mt-6 font-mono text-xs text-dim">{VISION.caption}</p>
    </PageSection>
  );
}
