import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { ArticleToc } from "@/components/article-toc"
import { CaseStudyBody } from "@/components/case-study-body"
import { Container } from "@/components/container"
import { CtaBanner } from "@/components/cta-banner"
import { GlanceBox } from "@/components/glance-box"
import { HeaderBand } from "@/components/header-band"
import { RelatedLinks } from "@/components/related-links"
import { formatDate, slugifyHeading } from "@/lib/content"
import {
  canViewCaseStudy,
  caseStudies,
  getCaseStudy,
  primaryTopic,
} from "@/lib/work"

type Props = PageProps<"/cases/[slug]">

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }))
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params
  const study = getCaseStudy(slug)
  if (!study || !canViewCaseStudy(study)) {
    return {}
  }
  const title = `${study.title} · ZodOps`
  const description = study.description
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  }
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params
  const study = getCaseStudy(slug)
  if (!study || !canViewCaseStudy(study)) {
    notFound()
  }

  const topic = primaryTopic(study)
  const tocBlocks = [
    ...(study.glanceHeading
      ? [{ type: "h2" as const, text: study.glanceHeading }]
      : []),
    ...study.body.filter(
      (block): block is { type: "h2"; text: string } => block.type === "h2"
    ),
  ]

  return (
    <>
      <HeaderBand>
        <Container className="py-[var(--section-py)]">
          <nav
            aria-label="Breadcrumb"
            className="text-[14px] font-semibold text-label-on-dark"
          >
            <Link href="/cases/" className="hover:underline">
              Cases
            </Link>
            <span className="mx-2 text-label-on-dark/60" aria-hidden="true">
              /
            </span>
            <Link href={`/tech/${topic.slug}/`} className="hover:underline">
              {topic.label}
            </Link>
          </nav>

          <h1 className="mt-4 max-w-[24ch] text-[clamp(36px,3.2vw,64px)] leading-[1.12] font-semibold tracking-[-0.02em] text-white">
            {study.title}
          </h1>

          <p className="mt-4 max-w-[56ch] text-[clamp(18px,1.2vw,22px)] leading-[1.55] text-muted-on-dark">
            {study.excerpt}
          </p>

          <p className="mt-6 text-[15px] text-faint-on-dark">
            {study.industry ? `${study.industry} · ` : ""}
            {study.date ? `${formatDate(study.date)} · ` : ""}
            {study.minutes} min read
          </p>
        </Container>
      </HeaderBand>

      <article className="py-[var(--section-py)]">
        <Container>
          <div className="grid min-w-0 gap-12 lg:grid-cols-[minmax(0,72ch)_280px] lg:justify-between lg:gap-14">
            <div className="min-w-0 max-w-[72ch]">
              {study.glanceHeading ? (
                <h2
                  id={slugifyHeading(study.glanceHeading)}
                  className="mb-4 scroll-mt-10 text-[26px] leading-[1.25] font-semibold tracking-[-0.02em] text-brand"
                >
                  {study.glanceHeading}
                </h2>
              ) : null}
              <div className="mb-12">
                <GlanceBox
                  rows={study.glance}
                  caption={
                    study.glanceCaption ??
                    "Case study summary: environment, role, tools, and timeline"
                  }
                />
              </div>

              <CaseStudyBody blocks={study.body} />

              {study.related && study.related.length > 0 ? (
                <RelatedLinks links={study.related} />
              ) : null}
            </div>

            <ArticleToc blocks={tocBlocks} label="ON THIS PAGE" />
          </div>
        </Container>
      </article>

      <CtaBanner
        heading="Have a problem that looks like one of these?"
        description="I'm open to new roles in agent and data security."
      />
    </>
  )
}
