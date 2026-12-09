import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { ArticleToc } from "@/components/article-toc"
import { CaseStudyBody } from "@/components/case-study-body"
import { Container } from "@/components/container"
import { CtaBanner } from "@/components/cta-banner"
import { GlanceBox } from "@/components/glance-box"
import {
  HeaderBand,
  heroAsideClassName,
  heroCardClassName,
  heroRowClassName,
} from "@/components/header-band"
import { RelatedLinks } from "@/components/related-links"
import { formatDate, slugifyHeading } from "@/lib/content"
import { site } from "@/lib/site"
import { collapseWhitespace } from "@/lib/utils"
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
  const description = collapseWhitespace(study.description)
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
        <Container className="py-16 lg:py-[88px]">
          <div className={heroRowClassName}>
            <div className="min-w-0">
              <nav
                aria-label="Breadcrumb"
                className="text-[14px] font-semibold text-label-on-dark"
              >
                <Link href="/cases/" className="hover:underline">
                  Cases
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
                {study.title}
              </h1>

              <p className="prose-lines mt-6 max-w-[640px] text-[18px] leading-[1.55] text-muted-on-dark sm:text-[22px]">
                {study.excerpt}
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
                  {study.industry ? (
                    <div className="flex items-baseline justify-between gap-4 py-3.5">
                      <dt className="text-[12px] font-semibold tracking-[0.08em] text-faint-on-dark uppercase">
                        Industry
                      </dt>
                      <dd className="text-[15px] font-medium text-white">
                        {study.industry}
                      </dd>
                    </div>
                  ) : null}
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
                  {study.date ? (
                    <div className="flex items-baseline justify-between gap-4 py-3.5">
                      <dt className="text-[12px] font-semibold tracking-[0.08em] text-faint-on-dark uppercase">
                        Published
                      </dt>
                      <dd className="text-[15px] font-medium text-white">
                        {formatDate(study.date)}
                      </dd>
                    </div>
                  ) : null}
                  <div className="flex items-baseline justify-between gap-4 pt-3.5">
                    <dt className="text-[12px] font-semibold tracking-[0.08em] text-faint-on-dark uppercase">
                      Read time
                    </dt>
                    <dd className="text-[15px] font-medium text-white">
                      {study.minutes} min read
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

            <ArticleToc
              blocks={tocBlocks}
              label="ON THIS PAGE"
              className="lg:col-span-4"
            />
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
