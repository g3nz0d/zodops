import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { ArticleBody } from "@/components/article-body"
import { ArticleToc } from "@/components/article-toc"
import { Container } from "@/components/container"
import { GlanceBox } from "@/components/glance-box"
import { HeaderBand, heroCardClassName } from "@/components/header-band"
import { RelatedLinks } from "@/components/related-links"
import {
  anatomies,
  anatomyStackLabel,
  canViewAnatomy,
  getAnatomy,
  primaryAnatomyTopic,
} from "@/lib/anatomy"
import { formatDate } from "@/lib/content"
import { site } from "@/lib/site"

type Props = PageProps<"/anatomy/[slug]">

export function generateStaticParams() {
  return anatomies.map((item) => ({ slug: item.slug }))
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params
  const item = getAnatomy(slug)
  if (!item || !canViewAnatomy(item)) {
    return {}
  }
  const title = `${item.title} · ZodOps`
  const description = item.description
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
    },
  }
}

export default async function AnatomyDetailPage({ params }: Props) {
  const { slug } = await params
  const item = getAnatomy(slug)
  if (!item || !canViewAnatomy(item)) {
    notFound()
  }

  const topic = primaryAnatomyTopic(item)

  return (
    <>
      <HeaderBand>
        <Container className="flex items-center py-16 lg:min-h-[560px] lg:py-24">
          <div className="grid w-full grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="min-w-0 lg:col-span-7">
              <nav
                aria-label="Breadcrumb"
                className="text-[14px] font-semibold text-label-on-dark"
              >
                <Link href="/anatomy/" className="hover:underline">
                  Anatomy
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

              <h1 className="mt-3 text-[44px] leading-[1.08] font-semibold tracking-[-0.02em] text-balance text-white sm:text-[64px] lg:text-[72px]">
                {item.title}
              </h1>

              <p className="mt-5 max-w-[600px] whitespace-pre-line text-[18px] leading-[1.55] text-muted-on-dark sm:text-[22px]">
                {item.excerpt}
              </p>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <div className={`${heroCardClassName} p-7`}>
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
                    <dt className="text-[12px] font-semibold tracking-[0.06em] text-faint-on-dark uppercase">
                      Stack
                    </dt>
                    <dd className="text-[15px] font-medium text-white">
                      {anatomyStackLabel[item.stack]}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 py-3.5">
                    <dt className="text-[12px] font-semibold tracking-[0.06em] text-faint-on-dark uppercase">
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
                    <dt className="text-[12px] font-semibold tracking-[0.06em] text-faint-on-dark uppercase">
                      Published
                    </dt>
                    <dd className="text-[15px] font-medium text-white">
                      {formatDate(item.date)}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 pt-3.5">
                    <dt className="text-[12px] font-semibold tracking-[0.06em] text-faint-on-dark uppercase">
                      Read time
                    </dt>
                    <dd className="text-[15px] font-medium text-white">
                      {item.minutes} min read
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
              <div className="mb-12">
                <GlanceBox
                  rows={item.glance}
                  caption="Anatomy summary: system, stack, and the miss"
                />
              </div>

              <ArticleBody blocks={item.body} />

              {item.related && item.related.length > 0 ? (
                <RelatedLinks links={item.related} />
              ) : null}

              {item.sources && item.sources.length > 0 ? (
                <div className="mt-12 border-t border-line pt-8">
                  <h2 className="text-[22px] font-semibold tracking-[-0.02em] text-brand">
                    Sources
                  </h2>
                  <ul className="mt-4 space-y-2.5 text-[16px] leading-[1.7] text-prose">
                    {item.sources.map((source) => (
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
            </div>

            <ArticleToc
              blocks={item.body}
              label="ON THIS PAGE"
              className="lg:col-span-4"
            />
          </div>
        </Container>
      </article>
    </>
  )
}
