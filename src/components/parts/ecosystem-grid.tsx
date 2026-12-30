import { TextLink } from "@/components/ui/text-link";
import { PARTS } from "@/content/parts";

/** Three-card static overview of Core, the SDK, and the browser extension. */
export function EcosystemGrid() {
  return (
    <div className="mt-10 grid gap-5 md:mt-12 lg:grid-cols-3">
      {PARTS.cards.map((card) => (
        <article
          key={card.title}
          className="flex min-w-0 flex-col justify-between rounded-xl border border-rule bg-panel p-6"
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs text-dim">{card.zone}</span>
              {card.zoneTag ? (
                <span className="rounded-full border border-amber-edge bg-amber-wash px-2 py-0.5 font-mono text-[11px] text-amber">
                  {card.zoneTag}
                </span>
              ) : null}
            </div>
            <h3 className="mt-3 text-lg font-semibold tracking-[-0.02em] text-fg">{card.title}</h3>
            <p className="mt-2.5 text-sm leading-[1.6] text-muted">{card.body}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {card.highlights.map((highlight) => (
                <span
                  key={highlight}
                  className="rounded border border-line bg-ink px-2 py-0.5 font-mono text-[11px] text-dim"
                >
                  {highlight}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 border-t border-line pt-4">
            <TextLink
              link={card.link}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-fg"
              trailing=" →"
            />
          </div>
        </article>
      ))}
    </div>
  );
}
