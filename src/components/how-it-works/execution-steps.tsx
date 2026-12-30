import { TONE_TEXT } from "@/components/ui/tone-class";
import { HOW_IT_WORKS } from "@/content/how-it-works";

/** Static four-step numbered pipeline for FluxIQ's deterministic execution loop. */
export function ExecutionSteps() {
  const { stepsHeader, steps } = HOW_IT_WORKS;

  return (
    <div className="mt-10 min-w-0 md:mt-12">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="font-mono text-xs tracking-[0.08em] text-soft uppercase">{stepsHeader.label}</h3>
        <span className="font-mono text-xs text-dim">{stepsHeader.meta}</span>
      </div>

      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step) => (
          <li key={step.number} className="flex min-w-0 flex-col rounded-xl border border-rule bg-panel p-5">
            <div className="flex items-center justify-between gap-2 border-b border-line pb-3">
              <span className="font-mono text-xs font-medium text-amber">{step.number}</span>
              <span className={`font-mono text-[11px] ${TONE_TEXT[step.tone]}`}>{step.tag}</span>
            </div>
            <h4 className="mt-4 text-base font-semibold tracking-[-0.015em] text-fg">{step.title}</h4>
            <p className="mt-2 text-sm leading-[1.6] text-muted">{step.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
