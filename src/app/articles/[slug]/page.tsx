import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { ArticleBody } from "@/components/article-body"
import { ArticleToc } from "@/components/article-toc"
import { Container } from "@/components/container"
import {
  HeaderBand,
  heroAsideClassName,
  heroCardClassName,
  heroRowClassName,
} from "@/components/header-band"
import {
  articles,
  canViewArticle,
  formatDate,
  getArticle,
  publishedArticles,
  topicBySlug,
} from "@/lib/content"
import { site } from "@/lib/site"
import { collapseWhitespace } from "@/lib/utils"

type Props = PageProps<"/articles/[slug]">

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }))
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article || !canViewArticle(article)) {
    return {}
  }
  return {
    description: collapseWhitespace(article.excerpt),
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article || !canViewArticle(article)) {
    notFound()
  }

  const topic = topicBySlug(article.topic)
  const others = publishedArticles.filter((item) => item.slug !== article.slug)
  const sameTopic = others.filter((item) => item.topic === article.topic)
  const otherTopics = others.filter((item) => item.topic !== article.topic)
  const keepReading = [...sameTopic, ...otherTopics].slice(0, 3)

  return (
    <>
      <HeaderBand>
        <Container className="py-16 lg:py-[88px]">
          <div className={heroRowClassName}>
            <div className="min-w-0">
              <nav
                aria-label="Breadcrumb"
                className="text-[14px] font-semibold text-label-on-dark"
              >
                <Link href="/articles/" className="hover:underline">
                  Articles
                </Link>
                <span
                  className="mx-2 text-label-on-dark/60"
                  aria-hidden="true"
                >
                  /
                </span>
                <Link href={`/tech/${topic.slug}/`} className="hover:underline">
                  {topic.label}
                </Link>
              </nav>

              <h1 className="mt-4 text-[36px] leading-[1.08] font-semibold tracking-[-0.02em] text-white lg:text-[clamp(34px,3.33vw,48px)]">
                {article.title}
              </h1>

              <p className="prose-lines mt-6 max-w-[640px] text-[18px] leading-[1.55] text-muted-on-dark sm:text-[22px]">
                {article.excerpt}
              </p>
            </div>

            <div className={heroAsideClassName}>
              <div className={`${heroCardClassName} p-8`}>
                <div className="flex items-center gap-3.5 border-b border-white/[0.08] pb-5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/zodi.jpg"
                    alt="Zodi Tagedini"
                    width={36}
                    height={36}
                    className="size-9 shrink-0 rounded-full object-cover object-top"
                  />
                  <div>
                    <p className="text-[15px] font-semibold text-white">
                      Zodi Tagedini
                    </p>
                    <p className="text-[13px] text-faint-on-dark">
                      {site.role}
                    </p>
                  </div>
                </div>

                <dl className="mt-1 divide-y divide-white/[0.08]">
                  <div className="flex items-baseline justify-between gap-4 py-3.5">
                    <dt className="text-[12px] font-semibold tracking-[0.08em] text-faint-on-dark uppercase">
                      Topic
                    </dt>
                    <dd className="text-[15px] font-medium text-white">
                      <Link
                        href={`/tech/${topic.slug}/`}
                        className="hover:text-brand-light hover:underline"
                      >
                        {topic.label}
                      </Link>
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3.5">
                    <dt className="text-[12px] font-semibold tracking-[0.08em] text-faint-on-dark uppercase">
                      Published
                    </dt>
                    <dd className="text-[15px] font-medium text-white">
                      {formatDate(article.date)}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 pt-3.5">
                    <dt className="text-[12px] font-semibold tracking-[0.08em] text-faint-on-dark uppercase">
                      Read time
                    </dt>
                    <dd className="text-[15px] font-medium text-white">
                      {article.minutes} min read
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </Container>
      </HeaderBand>

      <article className="py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
            <div className="min-w-0 lg:col-span-8">
              <ArticleBody blocks={article.body} />

              {article.sources && article.sources.length > 0 ? (
                <div className="mt-12 border-t border-line pt-8">
                  <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-brand">
                    Sources
                  </h2>
                  <ul className="prose-lines mt-4 space-y-2.5 text-[16px] leading-[1.7] text-prose">
                    {article.sources.map((source) => (
                      <li key={source.href} className="list-none">
                        <a
                          href={source.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-brand hover:underline"
                        >
                          {source.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="mt-14 flex flex-col items-start gap-5 border-t border-line pt-10 sm:flex-row sm:items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/zodi.jpg"
                  alt="Zodi Tagedini"
                  width={64}
                  height={64}
                  className="size-16 shrink-0 rounded-full object-cover object-top"
                />
                <div>
                  <p className="text-[17px] font-semibold text-ink">
                    Written by Zodi Tagedini
                  </p>
                  <p className="prose-lines mt-1 text-[15px] leading-relaxed text-body">
                    {"Enterprise security architect and veteran.\nThirteen years in cloud and data security."}
                  </p>
                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-2.5 inline-block text-[14px] font-semibold text-brand hover:underline"
                  >
                    Connect on LinkedIn →
                  </a>
                </div>
              </div>
            </div>

            <ArticleToc
              blocks={article.body}
              label="ON THIS PAGE"
              className="lg:col-span-4"
            />
          </div>
        </Container>
      </article>

      {keepReading.length > 0 ? (
        <section className="border-t border-line-soft bg-surface py-16 md:py-24">
          <Container>
            <h2 className="text-[28px] leading-[1.2] font-semibold tracking-[-0.02em] text-brand">
              Keep Reading
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {keepReading.map((item) => {
                const itemTopic = topicBySlug(item.topic)
                return (
                  <article key={item.slug} className="h-full min-w-0">
                    <Link
                      href={`/articles/${item.slug}/`}
                      className="card-hover flex h-full flex-col rounded-[20px] bg-white p-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    >
                      <p className="text-[13px] font-medium text-meta">
                        {itemTopic.label} · {item.minutes} min
                      </p>
                      <h3 className="mt-2.5 text-[19px] leading-snug font-semibold tracking-[-0.015em] text-ink">
                        {item.title}
                      </h3>
                    </Link>
                  </article>
                )
              })}
            </div>
          </Container>
        </section>
      ) : null}
    </>
  )
}
