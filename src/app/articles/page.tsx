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
} from "@/lib/content"

export const metadata: Metadata = {
  description:
    "Implementation-level articles on agent security, data security, field notes, and security automation.",
}

export default function ArticlesPage() {
  const latest = publishedArticles[0]
  const latestTopic = latest ? topicBySlug(latest.topic) : null

  return (
    <>
      <PageHeaderBand
        label={`Articles · ${publishedArticles.length} published`}
        title="The playbook I wish I'd had."
        subline="Implementation-level guides for securing cloud, data and agents."
        sublineClassName="lg:max-w-none lg:whitespace-nowrap lg:text-[clamp(16px,1.53vw,22px)]"
        aside={
          latest && latestTopic ? (
            <div className={`${heroCardClassName} p-8`}>
              <p className="text-[12px] font-semibold tracking-[0.08em] text-label-on-dark uppercase">
                Latest
              </p>
              <p className="mt-3 text-[13px] font-medium text-faint-on-dark">
                {latestTopic.label} · {latest.minutes} min
              </p>
              <h2 className="mt-2 text-[20px] leading-tight font-semibold tracking-[-0.015em] text-white lg:text-[clamp(14px,1.38vw,21px)] lg:whitespace-nowrap">
                {latest.title}
              </h2>
              <p className="prose-lines mt-2 text-[15px] leading-[1.55] text-muted-on-dark">
                {firstSentence(latest.excerpt)}
              </p>
              <div className="mt-6">
                <Link
                  href={`/articles/${latest.slug}/`}
                  className="inline-flex items-center justify-center rounded-[11px] bg-brand px-5 py-3 text-[14px] leading-none font-semibold text-white transition-colors hover:bg-[#235bd4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light"
                >
                  Read
                </Link>
              </div>
            </div>
          ) : null
        }
      />

      <section className="py-16 md:py-24">
        <Container>
          <Suspense
            fallback={
              <p className="prose-lines text-body">
                {publishedArticles.length > 0
                  ? "Loading articles…"
                  : "First essays are in progress.\nCheck back soon."}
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
