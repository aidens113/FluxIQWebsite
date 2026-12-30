import { WHY } from "@/content/why";

/**
 * Static comparison of recorded scripts, LLM-only agents, and FluxIQ:
 * stacked cards below `md`, crisp 4-column table from `md` up.
 */
export function ComparisonTable() {
  const { caption, columns, rows } = WHY.comparison;
  return (
    <>
      <div className="mt-10 grid gap-4 md:hidden">
        {rows.map((row) => (
          <article key={row.dimension} className="min-w-0 overflow-hidden rounded-xl border border-edge bg-panel">
            <h3 className="border-b border-line bg-ink px-4 py-3 text-sm font-semibold text-fg">{row.dimension}</h3>
            <dl>
              <div className="min-w-0 px-4 py-3">
                <dt className="font-mono text-[11px] tracking-[0.06em] text-dim uppercase">{columns.scripts}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted">{row.scripts}</dd>
              </div>
              <div className="min-w-0 border-t border-line px-4 py-3">
                <dt className="font-mono text-[11px] tracking-[0.06em] text-dim uppercase">{columns.agents}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-muted">{row.agents}</dd>
              </div>
              <div className="min-w-0 border-t border-amber-edge bg-amber-row px-4 py-3.5">
                <dt className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.06em] text-amber uppercase">
                  <span>{columns.fluxiq}</span>
                  <span className="rounded border border-amber-edge bg-amber-wash px-1.5 py-0.5 text-[10px] font-medium text-amber">
                    {columns.fluxiqTag}
                  </span>
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-fg">{row.fluxiq}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>

      <div className="mt-12 hidden min-w-0 overflow-hidden rounded-xl border border-edge bg-panel md:block">
        <table className="w-full table-fixed border-collapse text-left">
          <caption className="sr-only">{caption}</caption>
          <colgroup>
            <col className="w-[17%]" />
            <col className="w-[24%]" />
            <col className="w-[24%]" />
            <col className="w-[35%]" />
          </colgroup>
          <thead>
            <tr className="border-b border-edge bg-ink">
              <th
                scope="col"
                className="min-w-0 px-5 py-4 font-mono text-xs font-medium tracking-[0.06em] text-dim uppercase"
              >
                {columns.dimension}
              </th>
              <th
                scope="col"
                className="min-w-0 border-l border-line px-5 py-4 font-mono text-xs font-medium tracking-[0.06em] text-dim uppercase"
              >
                {columns.scripts}
              </th>
              <th
                scope="col"
                className="min-w-0 border-l border-line px-5 py-4 font-mono text-xs font-medium tracking-[0.06em] text-dim uppercase"
              >
                {columns.agents}
              </th>
              <th scope="col" className="min-w-0 border-l border-amber-edge bg-amber-wash px-5 py-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold tracking-[0.06em] text-amber uppercase">
                    {columns.fluxiq}
                  </span>
                  <span className="rounded border border-amber-edge bg-amber-row px-2 py-0.5 font-mono text-[11px] font-medium text-amber">
                    {columns.fluxiqTag}
                  </span>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.dimension} className="border-t border-line align-top first:border-t-0">
                <th scope="row" className="min-w-0 px-5 py-4 text-sm font-semibold text-fg">
                  {row.dimension}
                </th>
                <td className="min-w-0 border-l border-line px-5 py-4 text-sm leading-relaxed text-muted">
                  {row.scripts}
                </td>
                <td className="min-w-0 border-l border-line px-5 py-4 text-sm leading-relaxed text-muted">
                  {row.agents}
                </td>
                <td className="min-w-0 border-l border-amber-edge bg-amber-row px-5 py-4 text-sm leading-relaxed text-fg">
                  {row.fluxiq}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
