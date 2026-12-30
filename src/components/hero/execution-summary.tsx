import { TONE_TEXT } from "@/components/ui/tone-class";
import { HERO } from "@/content/hero";

/**
 * Static three-tier execution summary for a FluxNode run:
 * Saved Flow Replay -> Symbolic Core (@fluxiq/fxkm) -> Teacher on Gap.
 */
export function ExecutionSummary() {
  const { summary } = HERO;
  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-edge bg-panel">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-5 py-3.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span aria-hidden="true" className="size-2 flex-none rounded-full bg-ok" />
          <p className="font-mono text-xs font-medium tracking-[0.06em] text-fg uppercase">{summary.label}</p>
        </div>
        <span className="rounded-md border border-edge bg-ink px-2.5 py-1 font-mono text-xs font-medium text-ok">
          {summary.status}
        </span>
      </div>

      <ol className="divide-y divide-line">
        {summary.tiers.map((tier) => {
          const isAttention = tier.tone === "attention";
          const badgeBorder = isAttention ? "border-amber-edge bg-amber-wash" : "border-edge bg-ink";
          return (
            <li key={tier.tier} className={`min-w-0 px-5 py-4 ${isAttention ? "bg-amber-row" : ""}`}>
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
                <div className="flex min-w-0 flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                  <span className="font-mono text-xs text-dim uppercase">{tier.tier}</span>
                  <p className="text-[15px] font-semibold text-fg">{tier.title}</p>
                </div>
                <span
                  className={`max-w-full break-words rounded border px-2 py-0.5 font-mono text-xs font-medium ${badgeBorder} ${TONE_TEXT[tier.tone]}`}
                >
                  {tier.badge}
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{tier.detail}</p>
            </li>
          );
        })}
      </ol>

      <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line bg-ink px-5 py-3.5">
        {summary.guarantees.map((item) => (
          <li key={item} className="flex items-center gap-2 font-mono text-xs text-soft">
            <span aria-hidden="true" className="size-1.5 flex-none rounded-full bg-amber" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
