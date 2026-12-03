"use client"

import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"

import {
  type Article,
  type TopicSlug,
  firstSentence,
  formatShortDate,
  publishedArticles,
  topicBySlug,
  topicSlugs,
  topics,
} from "@/lib/content"
import { cn } from "@/lib/utils"

function isFieldNote(article: Article) {
  return article.topic === "field-notes" || Boolean(article.fieldNotes)
}

function articlesForTopic(slug: TopicSlug) {
  if (slug === "field-notes") {
    return publishedArticles.filter(isFieldNote)
  }
  return publishedArticles.filter((article) => article.topic === slug)
}

function isTopicSlug(value: string | null): value is TopicSlug {
  return value !== null && topicSlugs.includes(value as TopicSlug)
}

export function ArticlesIndex() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const requested = searchParams.get("topic")
  const notesFallback = searchParams.get("notes") === "1"
  const activeTopic = isTopicSlug(requested)
    ? requested
    : notesFallback
      ? "field-notes"
      : null
  const articles = activeTopic
    ? articlesForTopic(activeTopic)
    : publishedArticles
  const active = topics.find((topic) => topic.slug === activeTopic)

  function showAll() {
    router.replace("/articles/", { scroll: false })
  }

  function showTopic(slug: TopicSlug) {
    router.replace(`/articles/?topic=${slug}`, { scroll: false })
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={showAll}
          aria-pressed={activeTopic === null}
          className={cn(
            "rounded-full border px-4 py-[9px] text-[14px] leading-none font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
            activeTopic === null
              ? "border-ink bg-ink text-white"
              : "border-[#DCE2EA] bg-white text-ink hover:border-ink/40 hover:bg-surface"
          )}
        >
          All {publishedArticles.length}
        </button>
        {topics.map((topic) => {
          const selected = activeTopic === topic.slug
          return (
            <button
              key={topic.slug}
              type="button"
              onClick={() => showTopic(topic.slug)}
              aria-pressed={selected}
              className={cn(
                "rounded-full border px-4 py-[9px] text-[14px] leading-none font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
                selected
                  ? "border-ink bg-ink text-white"
                  : "border-[#DCE2EA] bg-white text-ink hover:border-ink/40 hover:bg-surface"
              )}
            >
              {topic.label} {articlesForTopic(topic.slug).length}
            </button>
          )
        })}
      </div>

      {activeTopic === "field-notes" ? (
        <p className="mt-4 text-[14px] leading-relaxed text-meta italic">
          Working through something still being figured out, not settled
          guidance.
        </p>
      ) : null}

      {articles.length > 0 ? (
        <div className="mt-10 border-t border-line">
          {articles.map((article) => {
            const topic = topicBySlug(article.topic)
            return (
              <Link
                key={article.slug}
                href={`/articles/${article.slug}/`}
                className="group flex flex-col gap-2 border-b border-line px-4 py-[26px] transition-colors hover:bg-surface focus-visible:bg-surface focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand md:flex-row md:items-baseline md:gap-6"
              >
                <div className="flex items-center justify-between gap-4 md:block md:w-[120px] md:shrink-0">
                  <time
                    dateTime={article.date}
                    className="font-mono text-[13px] text-meta"
                  >
                    {formatShortDate(article.date)}
                  </time>
                  <span className="text-[13px] text-meta md:hidden">
                    {topic.label} · {article.minutes} min
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <h2 className="text-[21px] leading-[1.3] font-semibold tracking-[-0.015em] text-ink transition-colors group-hover:text-brand">
                    {article.title}
                  </h2>
                  <p className="mt-1.5 text-[16px] leading-[1.6] text-body">
                    {firstSentence(article.excerpt)}
                  </p>
                </div>

                <div className="hidden text-right text-[14px] text-meta md:block md:w-[200px] md:shrink-0">
                  {topic.label} · {article.minutes} min
                </div>
              </Link>
            )
          })}
        </div>
      ) : (
        <p className="mt-10 text-body">
          {active
            ? `No articles in ${active.label} yet.`
            : "First essays are in progress. Check back soon."}
        </p>
      )}

      <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-[18px] border border-line bg-surface px-7 py-6 sm:flex-row sm:items-center">
        <p className="text-[16px] font-medium text-ink">
          Get new articles in your feed reader.
        </p>
        <a
          href="/rss.xml"
          className="shrink-0 text-[15px] font-semibold text-brand transition-colors hover:underline"
        >
          Subscribe via RSS →
        </a>
      </div>
    </div>
  )
}
