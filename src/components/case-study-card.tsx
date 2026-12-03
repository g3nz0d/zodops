import {
  WritingCard,
  writingCardExcerptClassName,
  writingCardEyebrowClassName,
  writingCardMetaClassName,
  writingCardReadClassName,
  writingCardTitleClassName,
} from "@/components/writing-card"
import { formatDate, topicBySlug } from "@/lib/content"
import { type CaseStudy } from "@/lib/work"

export function CaseStudyCard({
  study,
  className,
}: {
  study: CaseStudy
  className?: string
}) {
  const topicLabel = study.topics
    .map((slug) => topicBySlug(slug).label)
    .join(" · ")

  return (
    <WritingCard href={`/cases/${study.slug}/`} className={className}>
      <p className={writingCardEyebrowClassName}>
        {study.industry ? `${study.industry} · ` : ""}
        {topicLabel} · {study.minutes} min
        {study.date ? ` · ${formatDate(study.date)}` : ""}
      </p>
      <h3 className={writingCardTitleClassName}>{study.title}</h3>
      <p className={writingCardExcerptClassName}>{study.excerpt}</p>
      {study.tools.length > 0 ? (
        <p className={writingCardMetaClassName}>{study.tools.join(" · ")}</p>
      ) : null}
      <span className={writingCardReadClassName}>Read →</span>
    </WritingCard>
  )
}
