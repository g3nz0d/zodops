import Link from "next/link"

import { CodeBlock } from "@/components/code-block"
import { InlineText } from "@/components/inline-text"
import { TableBlock } from "@/components/table-block"
import type { CaseStudyBlock } from "@/lib/work"
import { slugifyHeading } from "@/lib/content"
import { cn } from "@/lib/utils"

export function CaseStudyBody({ blocks }: { blocks: CaseStudyBlock[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((block, index) => {
        if (block.type === "p") {
          return (
            <p
              key={index}
              className="prose-lines text-[17px] leading-[1.75] text-prose"
            >
              <InlineText text={block.text} />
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
        if (block.type === "ol") {
          return (
            <ol
              key={index}
              className="list-decimal space-y-2 pl-5 text-[17px] leading-[1.75] text-prose"
            >
              {block.items.map((item) => (
                <li key={item} className="prose-lines marker:text-brand">
                  <InlineText text={item} />
                </li>
              ))}
            </ol>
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
                  <InlineText text={item} />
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
        if (block.type === "table") {
          return (
            <TableBlock
              key={index}
              headers={block.headers}
              rows={block.rows}
              compact={block.compact}
            />
          )
        }
        return (
          <ul
            key={index}
            className="space-y-3 pl-5 text-[17px] leading-[1.75] text-prose"
          >
            {block.items.map((item) => (
              <li key={item.href} className="prose-lines list-disc marker:text-brand">
                <Link
                  href={item.href}
                  className="font-medium text-brand hover:underline"
                >
                  {item.label}
                </Link>
                {": "}
                {item.note}
              </li>
            ))}
          </ul>
        )
      })}
    </div>
  )
}
