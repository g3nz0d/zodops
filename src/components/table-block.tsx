import { InlineCopy } from "@/components/inline-copy"
import { cn } from "@/lib/utils"

const TWO_LINE_TITLE = 34

function keepOnOneLine(text: string): boolean {
  const length = text.trim().length
  return length > 0 && length <= TWO_LINE_TITLE
}

export function TableBlock({
  headers,
  rows,
  compact,
}: {
  headers: string[]
  rows: string[][]
  compact?: boolean
}) {
  const visibleRows = rows.filter((row) =>
    row.some((cell) => cell.trim() !== "")
  )

  return (
    <div className="overflow-x-auto rounded-[14px] border border-line bg-white">
      <table className="w-full border-collapse text-left text-[14px]">
        <thead>
          <tr className="bg-surface">
            {headers.map((header, index) => (
              <th
                key={index}
                className={cn(
                  "px-4 py-[14px] text-[13px] font-semibold text-body",
                  keepOnOneLine(header) && "whitespace-nowrap",
                  visibleRows.length > 0 && "border-b border-line",
                  compact && "py-2.5 text-[12.5px]"
                )}
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        {visibleRows.length > 0 ? (
          <tbody>
            {visibleRows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className={cn(
                      "px-4 py-[14px] leading-relaxed text-prose",
                      rowIndex !== visibleRows.length - 1 &&
                        "border-b border-line",
                      cellIndex === 0 &&
                        keepOnOneLine(cell) &&
                        "whitespace-nowrap"
                    )}
                  >
                    <InlineCopy text={cell} inTable />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        ) : null}
      </table>
    </div>
  )
}
