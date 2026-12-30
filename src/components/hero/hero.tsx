import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/link-button";
import { HERO } from "@/content/hero";
import { ExecutionSummary } from "./execution-summary";
import { PaperBanner } from "./paper-banner";

/**
 * The opening band: paper announcement, headline, lede, and two actions beside
 * the static three-tier FluxNode execution summary on desktop, stacked on mobile.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title">
      <Container className="py-12 md:py-20 lg:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-14">
          <div className="min-w-0">
            <PaperBanner />
            <h1
              id="hero-title"
              className="text-balance text-[clamp(2.375rem,5.2vw,3.75rem)] leading-[1.04] font-semibold tracking-[-0.035em] text-fg"
            >
              {HERO.title.lead} <span className="text-dim">{HERO.title.muted}</span>
            </h1>
            <p className="mt-6 max-w-[560px] text-lg leading-relaxed text-muted">{HERO.lede}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {HERO.actions.map((action) => (
                <LinkButton key={action.href} action={action} />
              ))}
            </div>
          </div>
          <div className="min-w-0">
            <ExecutionSummary />
          </div>
        </div>
      </Container>
    </section>
  );
}
