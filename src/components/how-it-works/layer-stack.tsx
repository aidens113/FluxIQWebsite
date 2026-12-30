import { TONE_TEXT } from "@/components/ui/tone-class";
import { HOW_IT_WORKS } from "@/content/how-it-works";

/** Static four-layer stack showing FluxIQ's symbolic knowledge hierarchy. */
export function LayerStack() {
  const { layersHeader, layers, proofNote } = HOW_IT_WORKS;

  return (
    <div className="mt-10 min-w-0 overflow-hidden rounded-xl border border-rule bg-panel md:mt-12">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3 sm:px-6">
        <span className="font-mono text-xs tracking-[0.06em] text-fg uppercase">{layersHeader.label}</span>
        <span className="font-mono text-xs text-dim">{layersHeader.runtime}</span>
      </div>

      <ol className="divide-y divide-line">
        {layers.map((layer) => {
          const isLearned = layer.tone === "attention";
          return (
            <li
              key={layer.id}
              className={`grid gap-3 px-4 py-5 sm:px-6 md:grid-cols-[7.5rem_minmax(0,1fr)] md:gap-6 ${
                isLearned ? "bg-amber-row" : ""
              }`}
            >
              <div className="flex items-start">
                <span
                  className={`inline-flex items-center rounded border px-2.5 py-1 font-mono text-xs font-medium tracking-[0.04em] ${
                    isLearned
                      ? "border-amber-edge bg-amber-wash text-amber"
                      : `border-rule bg-ink ${TONE_TEXT[layer.tone]}`
                  }`}
                >
                  {layer.id}
                </span>
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                  <h3 className="text-base font-semibold tracking-[-0.015em] text-fg">{layer.title}</h3>
                  <span className={`font-mono text-xs ${TONE_TEXT[layer.tone]}`}>{layer.scope}</span>
                </div>
                <p className="mt-2 max-w-[68ch] text-sm leading-[1.6] text-muted">{layer.body}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {layer.facts.map((fact) => (
                    <span
                      key={fact}
                      className="rounded border border-line bg-ink px-2 py-0.5 font-mono text-[11px] text-dim"
                    >
                      {fact}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="flex flex-col gap-1 border-t border-line bg-ink/50 px-4 py-3.5 sm:flex-row sm:items-baseline sm:gap-3 sm:px-6">
        <span className="shrink-0 font-mono text-xs text-amber">{proofNote.label}</span>
        <p className="text-xs leading-[1.55] text-muted">{proofNote.body}</p>
      </div>
    </div>
  );
}
