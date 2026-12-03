import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { ArticleBody } from "@/components/article-body"
import { ArticleToc } from "@/components/article-toc"
import { Container } from "@/components/container"
import { GlanceBox } from "@/components/glance-box"
import { HeaderBand } from "@/components/header-band"
import { RelatedLinks } from "@/components/related-links"
import {
  anatomies,
  anatomyStackLabel,
  canViewAnatomy,
  getAnatomy,
  primaryAnatomyTopic,
} from "@/lib/anatomy"
import { formatDate } from "@/lib/content"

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
        <Container className="py-16 md:py-24">
          <nav
            aria-label="Breadcrumb"
            className="text-[14px] font-semibold text-label-on-dark"
          >
            <Link href="/anatomy/" className="hover:underline">
              Anatomy
            </Link>
            <span className="mx-2 text-label-on-dark/60" aria-hidden="true">
              /
            </span>
            <Link href={`/tech/${topic.slug}/`} className="hover:underline">
              {topic.label}
            </Link>
          </nav>

          <h1 className="mt-4 max-w-4xl text-[36px] leading-[1.15] font-semibold tracking-[-0.02em] text-white sm:text-[48px]">
            {item.title}
          </h1>

          <p className="mt-4 max-w-[720px] whitespace-pre-line text-[18px] leading-[1.55] text-muted-on-dark sm:text-[20px]">
            {item.excerpt}
          </p>

          <p className="mt-6 text-[15px] text-faint-on-dark">
            {anatomyStackLabel[item.stack]} · {formatDate(item.date)} ·{" "}
            {item.minutes} min read
          </p>
        </Container>
      </HeaderBand>

      <article className="py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
            <div className="min-w-0 lg:col-span-8">
              <div className="max-w-[72ch]">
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
