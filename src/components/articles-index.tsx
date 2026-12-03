"use client"

import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"

import {
  firstSentence,
  formatDate,
  getTopic,
  publishedArticles,
  topicBySlug,
  topics,
  type TopicSlug,
} from "@/lib/content"
import { cn } from "@/lib/utils"

function topicCount(slug: TopicSlug): number {
  return publishedArticles.filter((article) => article.topic === slug).length
}

export function ArticlesIndex() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const rawTopic = searchParams.get("topic")
  const activeTopic: TopicSlug | "all" =
    rawTopic && getTopic(rawTopic) ? (rawTopic as TopicSlug) : "all"

  const activeTopics = topics.filter((topic) => topicCount(topic.slug) > 0)
  const articles =
    activeTopic === "all"
      ? publishedArticles
      : publishedArticles.filter((article) => article.topic === activeTopic)

  function selectTopic(next: TopicSlug | "all") {
    const href = next === "all" ? "/articles/" : `/articles/?topic=${next}`
    router.replace(href, { scroll: false })
  }

  return (
    <div>
      <div
        role="group"
        aria-label="Filter articles by topic"
        className="flex flex-wrap gap-2"
      >
        <button
          type="button"
          onClick={() => selectTopic("all")}
          aria-pressed={activeTopic === "all"}
          className={cn(
            "rounded-full border px-[18px] py-2 text-[14px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
            activeTopic === "all"
              ? "border-ink bg-ink text-white"
              : "border-line bg-white text-body hover:border-ink/40 hover:text-ink"
          )}
        >
          All ({publishedArticles.length})
        </button>
        {activeTopics.map((topic) => {
          const isActive = activeTopic === topic.slug
          const count = topicCount(topic.slug)
          return (
            <button
              key={topic.slug}
              type="button"
              onClick={() => selectTopic(topic.slug)}
              aria-pressed={isActive}
              className={cn(
                "rounded-full border px-[18px] py-2 text-[14px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
                isActive
                  ? "border-ink bg-ink text-white"
                  : "border-line bg-white text-body hover:border-ink/40 hover:text-ink"
              )}
            >
              {topic.label} ({count})
            </button>
          )
        })}
      </div>

      {articles.length > 0 ? (
        <div className="mt-10 grid grid-cols-1 gap-[var(--grid-gap)] md:grid-cols-3 3xl:grid-cols-4">
          {articles.map((article) => {
            const topic = topicBySlug(article.topic)
            return (
              <article key={article.slug} className="h-full min-w-0">
                <Link
                  href={`/articles/${article.slug}/`}
                  className="card-hover flex h-full flex-col rounded-[20px] bg-white p-[var(--card-pad)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                >
                  <p className="text-[13px] font-medium text-meta">
                    {formatDate(article.date)} · {topic.label} ·{" "}
                    {article.minutes} min
                  </p>
                  <h2 className="mt-3 text-[21px] leading-[1.3] font-semibold tracking-[-0.015em] text-ink">
                    {article.title}
                  </h2>
                  <p className="mt-3 flex-1 text-[15px] leading-[1.6] text-body">
                    {firstSentence(article.excerpt)}
                  </p>
                  <span className="mt-6 text-[14px] font-semibold text-brand">
                    Read →
                  </span>
                </Link>
              </article>
            )
          })}
        </div>
      ) : (
        <p className="mt-10 text-body">
          No articles in this topic yet. Check back soon.
        </p>
      )}

      <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-[20px] border border-line bg-surface p-[var(--card-pad)] sm:flex-row sm:items-center">
        <p className="text-[15px] leading-relaxed text-body">
          Want new write-ups when they drop?
        </p>
        <a
          href="/rss.xml"
          className="shrink-0 text-[15px] font-semibold text-brand hover:underline"
        >
          Subscribe via RSS →
        </a>
      </div>
    </div>
  )
}
