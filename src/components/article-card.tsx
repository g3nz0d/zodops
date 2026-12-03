import {
  WritingCard,
  writingCardExcerptClassName,
  writingCardEyebrowClassName,
  writingCardReadClassName,
  writingCardTitleClassName,
} from "@/components/writing-card"
import { type Article, topicBySlug } from "@/lib/content"

export function ArticleCard({
  article,
  className,
}: {
  article: Article
  className?: string
}) {
  const topic = topicBySlug(article.topic)

  return (
    <WritingCard href={`/articles/${article.slug}/`} className={className}>
      <p className={writingCardEyebrowClassName}>
        {topic.label} · {article.minutes} min
      </p>
      <h3 className={writingCardTitleClassName}>{article.title}</h3>
      <p className={writingCardExcerptClassName}>{article.excerpt}</p>
      <span className={writingCardReadClassName}>Read →</span>
    </WritingCard>
  )
}
