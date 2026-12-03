import { InlineCopy } from "@/components/inline-copy"

export function GlanceBox({
  rows,
  caption = "Case study summary: environment, role, tools, and timeline",
}: {
  rows: { label: string; value: string }[]
  caption?: string
}) {
  return (
    <div className="overflow-hidden rounded-[14px] border border-line bg-white">
      <p className="border-b border-line bg-surface px-4 py-3 text-[12px] font-semibold tracking-[0.08em] text-meta uppercase">
        At a glance
      </p>
      <table className="w-full border-collapse text-left text-[14px]">
        <caption className="sr-only">{caption}</caption>
        <tbody>
          {rows.map((row) => (
            <tr
              key={row.label}
              className="group block border-b border-line last:border-b-0 sm:table-row"
            >
              <th
                scope="row"
                className="block px-4 pt-3 pb-1 align-top text-[13px] font-semibold text-body sm:table-cell sm:w-40 sm:border-b sm:border-line sm:py-[14px] sm:pr-6 sm:group-last:border-b-0"
              >
                {row.label}
              </th>
              <td className="block px-4 pt-0 pb-3 leading-relaxed text-prose sm:table-cell sm:border-b sm:border-line sm:py-[14px] sm:group-last:border-b-0">
                <InlineCopy text={row.value} inTable />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
