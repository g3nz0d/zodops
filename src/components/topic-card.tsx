import Link from "next/link"

import { articlesByTopic, type Topic } from "@/lib/content"
import { cn } from "@/lib/utils"

function countLabel(count: number): string {
  if (count === 0) {
    return "Explore topic"
  }
  return `${count} ${count === 1 ? "article" : "articles"}`
}

export function TopicCard({
  topic,
  featured = false,
}: {
  topic: Topic
  featured?: boolean
}) {
  const count = articlesByTopic(topic.slug).length

  if (featured) {
    return (
      <Link
        href={`/tech/${topic.slug}/`}
        className={cn(
          "card-hover flex flex-col gap-4 rounded-[20px] bg-surface p-[var(--card-pad)] sm:flex-row sm:items-center sm:justify-between sm:gap-10"
        )}
      >
        <div className="min-w-0">
          <p className="text-[13px] font-semibold text-brand">Featured topic</p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {topic.name}
          </h3>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-body">
            {topic.description}
          </p>
        </div>
        <p className="shrink-0 text-[14px] font-semibold text-brand">
          {countLabel(count)} →
        </p>
      </Link>
    )
  }

  return (
    <Link
      href={`/tech/${topic.slug}/`}
      className="card-hover flex min-h-[148px] flex-col rounded-[20px] bg-surface p-[var(--card-pad)]"
    >
      <h3 className="text-[18px] font-semibold tracking-tight text-ink">
        {topic.name}
      </h3>
      <p className="mt-2 flex-1 text-[14px] leading-relaxed text-body">
        {topic.description}
      </p>
      <p className="mt-4 text-[14px] font-semibold text-brand">
        {countLabel(count)} →
      </p>
    </Link>
  )
}
