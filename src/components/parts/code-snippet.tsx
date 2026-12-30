import { PARTS } from "@/content/parts";

/** Static embedded SDK code example showing defineEnvironment, defineFluxNode, and FluxIQ.local(). */
export function CodeSnippet() {
  const { snippet } = PARTS;
  const rows = snippet.code.split("\n").map((text, n) => ({ lineNumber: n + 1, text }));

  return (
    <div className="mt-10 min-w-0 md:mt-12">
      <div className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h3 className="font-mono text-xs tracking-[0.08em] text-soft uppercase">{snippet.eyebrow}</h3>
        <p className="text-xs text-dim">{snippet.caption}</p>
      </div>

      <div className="min-w-0 overflow-hidden rounded-xl border border-rule bg-panel">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3 sm:px-5">
          <span className="font-mono text-xs font-medium text-fg">{snippet.filename}</span>
          <span className="rounded border border-rule bg-ink px-2 py-0.5 font-mono text-[11px] text-dim">
            {snippet.badge}
          </span>
        </div>

        <pre className="m-0 overflow-x-auto p-4 font-mono text-[12.5px] leading-[1.65] sm:p-5 sm:text-[13px]">
          <code>
            {rows.map((row) => {
              const isComment = row.text.trimStart().startsWith("//");
              return (
                <span key={row.lineNumber} className={`block ${isComment ? "text-dim" : "text-soft"}`}>
                  <span aria-hidden="true" className="mr-4 inline-block w-5 text-right text-dim/70 select-none">
                    {row.lineNumber}
                  </span>
                  {row.text}
                  {row.lineNumber < rows.length ? "\n" : ""}
                </span>
              );
            })}
          </code>
        </pre>

        <div className="flex flex-col gap-1 border-t border-line bg-ink/50 px-4 py-3 font-mono text-xs sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <span className="text-dim">{snippet.footer.firstRun}</span>
          <span className="text-ok">{snippet.footer.secondRun}</span>
        </div>
      </div>
    </div>
  );
}
