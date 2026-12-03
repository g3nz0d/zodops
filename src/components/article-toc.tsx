"use client"

import { useEffect, useMemo, useState } from "react"

import type { Block, Topic } from "@/lib/content"
import { slugifyHeading } from "@/lib/content"
import { cn } from "@/lib/utils"

export function ArticleToc({
  blocks,
  label = "ON THIS PAGE",
  className,
}: {
  blocks: Block[]
  topic?: Topic
  label?: string
  className?: string
}) {
  const headings = useMemo(
    () =>
      blocks
        .filter(
          (block): block is { type: "h2"; text: string } => block.type === "h2"
        )
        .map((block) => ({
          id: slugifyHeading(block.text),
          text: block.text,
        })),
    [blocks]
  )

  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "")

  useEffect(() => {
    if (headings.length === 0) return

    const elements = headings
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    function updateActive() {
      const scrollY = window.scrollY + 120
      let current = elements[0].id
      for (const el of elements) {
        if (el.offsetTop <= scrollY) {
          current = el.id
        } else {
          break
        }
      }
      setActiveId(current)
    }

    updateActive()
    window.addEventListener("scroll", updateActive, { passive: true })
    return () => window.removeEventListener("scroll", updateActive)
  }, [headings])

  if (headings.length === 0) {
    return null
  }

  return (
    <aside
      aria-label="Table of contents"
      className={cn("hidden lg:sticky lg:top-8 lg:block lg:self-start", className)}
    >
      <p className="text-[13px] font-bold tracking-[0.08em] text-meta uppercase">
        {label}
      </p>
      <nav className="mt-4 border-l-2 border-line">
        {headings.map((heading) => {
          const isActive = activeId === heading.id
          return (
            <a
              key={heading.id}
              href={`#${heading.id}`}
              onClick={() => setActiveId(heading.id)}
              className={cn(
                "-ml-[2px] block border-l-2 py-1.5 pl-4 text-[15px] leading-snug transition-colors",
                isActive
                  ? "border-brand font-medium text-brand"
                  : "border-transparent text-body hover:text-ink"
              )}
            >
              {heading.text}
            </a>
          )
        })}
      </nav>
    </aside>
  )
}
