import type { PaperSection } from "@/content/paper";

export type ContentsListProps = {
  sections: readonly PaperSection[];
};

/** The paper's numbered contents list (01–06). */
export function ContentsList({ sections }: ContentsListProps) {
  return (
    <ol className="mt-6 grid gap-x-8 gap-y-3 border-t border-line pt-6 text-[14.5px] sm:grid-cols-2">
      {sections.map((section) => (
        <li key={section.num} className="flex items-baseline justify-between gap-3">
          <span className="min-w-0 text-soft">
            <span className="mr-2 font-mono text-xs text-amber">{section.num}</span>
            {section.title}
          </span>
          <span className="shrink-0 font-mono text-xs text-dim">p. {section.page}</span>
        </li>
      ))}
    </ol>
  );
}
