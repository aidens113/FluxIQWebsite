import { TONE_TEXT } from "@/components/ui/tone-class";
import type { Tone } from "@/content/types";
import type { VisionRoadmapStage } from "@/content/vision";

export type RoadmapTimelineProps = {
  stages: readonly VisionRoadmapStage[];
  className?: string;
};

const CARD_BORDER: Record<Tone, string> = {
  ok: "border-edge",
  attention: "border-amber-edge",
  neutral: "border-rule",
};

const DOT_BG: Record<Tone, string> = {
  ok: "bg-ok",
  attention: "bg-amber",
  neutral: "bg-edge",
};

/** Four static roadmap stage cards: Now, Next, Then, and Later. */
export function RoadmapTimeline({ stages, className }: RoadmapTimelineProps) {
  return (
    <ol className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-4 ${className ?? ""}`}>
      {stages.map((item) => (
        <li
          key={item.stage}
          className={`flex min-w-0 flex-col rounded-xl border bg-panel p-6 ${CARD_BORDER[item.tone]}`}
        >
          <div className="flex items-center justify-between gap-3">
            <span
              className={`inline-flex items-center gap-2 font-mono text-xs tracking-[0.06em] uppercase ${
                item.tone === "neutral" ? "text-dim" : TONE_TEXT[item.tone]
              }`}
            >
              <span aria-hidden="true" className={`size-2 rounded-full ${DOT_BG[item.tone]}`} />
              {item.stage}
            </span>
            <span className="font-mono text-xs text-dim">{item.step}</span>
          </div>
          <div className="mt-4 border-t border-line pt-4">
            <h3 className="text-[16px] leading-snug font-semibold tracking-[-0.01em] text-fg">{item.title}</h3>
            <p className="mt-2.5 text-[14px] leading-[1.6] text-muted">{item.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
