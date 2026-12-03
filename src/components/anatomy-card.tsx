import {
  WritingCard,
  writingCardExcerptClassName,
  writingCardEyebrowClassName,
  writingCardReadClassName,
  writingCardTitleClassName,
} from "@/components/writing-card"
import { anatomyStackLabel, type Anatomy } from "@/lib/anatomy"
import { formatDate, topicBySlug } from "@/lib/content"

export function AnatomyCard({
  item,
  className,
}: {
  item: Anatomy
  className?: string
}) {
  const primaryTopic = topicBySlug(item.topics[0] ?? "ai-agent-security")

  return (
    <WritingCard href={`/anatomy/${item.slug}/`} className={className}>
      <p className={writingCardEyebrowClassName}>
        {anatomyStackLabel[item.stack]} · {primaryTopic.label} · {item.minutes}{" "}
        min · {formatDate(item.date)}
      </p>
      <h3 className={writingCardTitleClassName}>{item.title}</h3>
      <p className={writingCardExcerptClassName}>{item.excerpt}</p>
      <span className={writingCardReadClassName}>Read →</span>
    </WritingCard>
  )
}
