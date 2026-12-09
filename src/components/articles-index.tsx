"use client"

import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"

import {
  firstSentence,
  formatShortDate,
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
            "rounded-full border px-4 py-[9px] text-[14px] font-medium transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
            activeTopic === "all"
              ? "border-brand bg-brand text-white"
              : "border-[#DCE2EA] bg-white text-body hover:border-ink/40 hover:text-ink"
          )}
        >
          All {publishedArticles.length}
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
                "rounded-full border px-4 py-[9px] text-[14px] font-medium transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
                isActive
                  ? "border-brand bg-brand text-white"
                  : "border-[#DCE2EA] bg-white text-body hover:border-ink/40 hover:text-ink"
              )}
            >
              {topic.label} {count}
            </button>
          )
        })}
      </div>

      {articles.length > 0 ? (
        <div className="mt-10 border-t border-line">
          {articles.map((article) => {
            const topic = topicBySlug(article.topic)
            return (
              <Link
                key={article.slug}
                href={`/articles/${article.slug}/`}
                className="group flex flex-col gap-2 border-b border-line py-[26px] transition-colors hover:bg-surface focus-visible:bg-surface focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand md:flex-row md:items-baseline md:gap-6"
              >
                <time
                  dateTime={article.date}
                  className="shrink-0 font-mono text-[13px] text-meta md:w-[120px]"
                >
                  {formatShortDate(article.date)}
                </time>

                <div className="min-w-0 flex-1">
                  <h2 className="text-[21px] leading-[1.3] font-semibold tracking-[-0.015em] text-ink transition-colors group-hover:text-brand">
                    {article.title}
                  </h2>
                  <p className="prose-lines mt-1.5 text-[16px] leading-[1.6] text-body">
                    {firstSentence(article.excerpt)}
                  </p>
                </div>

                <span className="shrink-0 text-[14px] text-meta md:w-[200px] md:text-right">
                  {topic.label} · {article.minutes} min
                </span>
              </Link>
            )
          })}
        </div>
      ) : (
        <p className="prose-lines mt-10 text-body">
          {"No articles in this topic yet.\nCheck back soon."}
        </p>
      )}

      <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-[18px] border border-line bg-surface px-7 py-6 sm:flex-row sm:items-center">
        <p className="prose-lines text-[15px] leading-relaxed text-body">
          Get new articles in your feed reader.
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
