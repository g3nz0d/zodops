import type { Metadata } from "next"
import Link from "next/link"
import { Suspense } from "react"

import { ArticlesIndex } from "@/components/articles-index"
import { Container } from "@/components/container"
import { heroCardClassName, PageHeaderBand } from "@/components/header-band"
import {
  firstSentence,
  publishedArticles,
  topicBySlug,
  topics,
} from "@/lib/content"

export const metadata: Metadata = {
  description:
    "Implementation-level articles on agent security, data security, field notes, and security automation.",
}

export default function ArticlesPage() {
  const latest = publishedArticles[0]
  const latestTopic = latest ? topicBySlug(latest.topic) : null
  const topicSummary = topics
    .map((topic) => ({
      label: topic.label,
      count: publishedArticles.filter((a) => a.topic === topic.slug).length,
    }))
    .filter((entry) => entry.count > 0)
    .map((entry) => `${entry.label} ${entry.count}`)
    .join(" · ")

  return (
    <>
      <PageHeaderBand
        label={`Articles · ${publishedArticles.length} published`}
        title="The playbook I wish I'd had."
        subline="Implementation-level guides for securing cloud, data and agents."
        aside={
          latest && latestTopic ? (
            <div className={`${heroCardClassName} p-7`}>
              <p className="text-[12px] font-semibold tracking-[0.08em] text-label-on-dark uppercase">
                Latest
              </p>
              <p className="mt-3 text-[13px] font-medium text-faint-on-dark">
                {latestTopic.label} · {latest.minutes} min
              </p>
              <h2 className="mt-2 text-[22px] leading-snug font-semibold tracking-[-0.015em] text-white">
                {latest.title}
              </h2>
              <p className="mt-2.5 text-[15px] leading-[1.55] text-muted-on-dark">
                {firstSentence(latest.excerpt)}
              </p>
              <div className="mt-5">
                <Link
                  href={`/articles/${latest.slug}/`}
                  className="inline-flex items-center justify-center rounded-[11px] bg-brand px-5 py-3 text-[14px] leading-none font-semibold text-white transition-colors hover:bg-[#235bd4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light"
                >
                  Read
                </Link>
              </div>
              {topicSummary ? (
                <p className="mt-6 border-t border-white/[0.08] pt-4 text-[13px] leading-[1.6] text-faint-on-dark">
                  {topicSummary}
                </p>
              ) : null}
            </div>
          ) : null
        }
      />

      <section className="py-16 md:py-24">
        <Container>
          <Suspense
            fallback={
              <p className="text-body">
                {publishedArticles.length > 0
                  ? "Loading articles…"
                  : "First essays are in progress. Check back soon."}
              </p>
            }
          >
            <ArticlesIndex />
          </Suspense>
        </Container>
      </section>
    </>
  )
}
