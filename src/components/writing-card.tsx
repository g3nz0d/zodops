import type { ReactNode } from "react"
import Link from "next/link"

import { cn } from "@/lib/utils"

export const writingCardClassName =
  "writing-card flex h-full flex-col rounded-[20px] bg-white p-[var(--card-pad)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"

export const writingCardEyebrowClassName =
  "text-[13px] font-medium text-meta"

export const writingCardTitleClassName =
  "mt-3 text-[20px] leading-snug font-semibold tracking-[-0.015em] text-ink"

export const writingCardExcerptClassName =
  "mt-3 flex-1 text-[15px] leading-relaxed text-body"

export const writingCardMetaClassName =
  "mt-3 text-[13px] text-meta"

export const writingCardReadClassName =
  "mt-6 text-[14px] font-semibold text-brand"

export const writingCardBadgeHoverClassName = ""

export function WritingCard({
  href,
  className,
  children,
}: {
  href: string
  className?: string
  children: ReactNode
}) {
  return (
    <article className="h-full">
      <Link href={href} className={cn(writingCardClassName, className)}>
        {children}
      </Link>
    </article>
  )
}
