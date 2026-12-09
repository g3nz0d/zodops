import { CodeBlock } from "@/components/code-block"
import { InlineCopy } from "@/components/inline-copy"
import { TableBlock } from "@/components/table-block"
import type { Block } from "@/lib/content"
import { slugifyHeading } from "@/lib/content"
import { cn } from "@/lib/utils"

export function ArticleBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((block, index) => {
        if (block.type === "p") {
          return (
            <p
              key={index}
              className="prose-lines text-[17px] leading-[1.75] text-prose"
            >
              <InlineCopy text={block.text} />
            </p>
          )
        }
        if (block.type === "h2") {
          return (
            <h2
              key={index}
              id={slugifyHeading(block.text)}
              className={cn(
                "scroll-mt-10 text-[26px] leading-[1.25] font-semibold tracking-[-0.02em] text-brand",
                index === 0 ? "mt-0" : "!mt-12"
              )}
            >
              {block.text}
            </h2>
          )
        }
        if (block.type === "ul") {
          return (
            <ul
              key={index}
              className="space-y-2 pl-5 text-[17px] leading-[1.75] text-prose"
            >
              {block.items.map((item) => (
                <li key={item} className="prose-lines list-disc marker:text-brand">
                  <InlineCopy text={item} />
                </li>
              ))}
            </ul>
          )
        }
        if (block.type === "code") {
          return (
            <CodeBlock
              key={index}
              caption={block.caption}
              code={block.code}
              changedLines={block.changedLines}
              changedNote={block.changedNote}
            />
          )
        }
        return (
          <TableBlock
            key={index}
            headers={block.headers}
            rows={block.rows}
            compact={block.compact}
          />
        )
      })}
    </div>
  )
}
