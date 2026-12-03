import Link from "next/link"

import { Container } from "@/components/container"
import { CtaBanner } from "@/components/cta-banner"
import { HeaderBand } from "@/components/header-band"
import { AgentScannerCard, HeroHeading, HeroIntro } from "@/components/hero-intro"
import { firstSentence, publishedArticles, topicBySlug } from "@/lib/content"

export default function HomePage() {
  const latest = publishedArticles.slice(0, 3)

  return (
    <>
      <HeaderBand>
        <Container className="py-16 lg:min-h-[560px] lg:py-20">
          <HeroHeading />
          <div className="mt-12 grid w-full grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
            <div className="min-w-0 lg:col-span-7">
              <HeroIntro />
            </div>
            <div className="min-w-0 lg:col-span-5">
              <AgentScannerCard />
            </div>
          </div>
        </Container>
      </HeaderBand>

      <section className="py-16 md:py-24">
        <Container>
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="text-[28px] leading-[1.2] font-semibold tracking-[-0.02em] text-brand">
              Latest Writing
            </h2>
            <Link
              href="/articles/"
              className="text-[15px] font-semibold text-brand transition-colors hover:underline"
            >
              All {publishedArticles.length} articles →
            </Link>
          </div>

          {latest.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {latest.map((article) => {
                const topic = topicBySlug(article.topic)
                return (
                  <article key={article.slug} className="h-full min-w-0">
                    <Link
                      href={`/articles/${article.slug}/`}
                      className="card-hover flex h-full flex-col rounded-[20px] bg-white p-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    >
                      <p className="text-[13px] font-medium text-meta">
                        {topic.label} · {article.minutes} min
                      </p>
                      <h3 className="mt-3 text-[21px] leading-[1.3] font-semibold tracking-[-0.015em] text-ink">
                        {article.title}
                      </h3>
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
              First essays are in progress. Check back soon.
            </p>
          )}
        </Container>
      </section>

      <section className="pb-16 md:pb-24">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Link
              href="/cases/"
              className="card-hover flex items-center justify-between gap-6 rounded-[20px] bg-surface p-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <div>
                <h2 className="text-[20px] font-semibold tracking-[-0.015em] text-ink">
                  Case studies
                </h2>
                <p className="mt-1.5 text-[15px] leading-relaxed text-body">
                  What I found, what I fixed, what changed.
                </p>
              </div>
              <span
                className="shrink-0 text-[20px] font-semibold text-brand"
                aria-hidden="true"
              >
                →
              </span>
            </Link>

            <Link
              href="/anatomy/"
              className="card-hover flex items-center justify-between gap-6 rounded-[20px] bg-surface p-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              <div>
                <h2 className="text-[20px] font-semibold tracking-[-0.015em] text-ink">
                  Config teardowns
                </h2>
                <p className="mt-1.5 text-[15px] leading-relaxed text-body">
                  Real configs, taken apart line by line.
                </p>
              </div>
              <span
                className="shrink-0 text-[20px] font-semibold text-brand"
                aria-hidden="true"
              >
                →
              </span>
            </Link>
          </div>
        </Container>
      </section>

      <CtaBanner
        label="Open to new roles"
        heading="Building something bold in agent security?"
        description="I'm looking for a team building what's next. Let's talk shop."
      />
    </>
  )
}
