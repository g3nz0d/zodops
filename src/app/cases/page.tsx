import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { Container } from "@/components/container"
import { CtaBanner } from "@/components/cta-banner"
import { heroCardClassName, PageHeaderBand } from "@/components/header-band"
import { topicBySlug } from "@/lib/content"
import {
  type CaseStudy,
  isCasesVisible,
  primaryTopic,
  visibleCaseStudies,
} from "@/lib/work"

export function generateMetadata(): Metadata {
  if (!isCasesVisible()) {
    return {}
  }
  return {
    title: "Cases · ZodOps",
    description:
      "Anonymized case studies from enterprise security programs: agent security, data security, and cloud security.",
    openGraph: {
      title: "Cases · ZodOps",
      description:
        "Anonymized case studies from enterprise security programs: agent security, data security, and cloud security.",
      type: "website",
    },
  }
}

function caseCardFacts(study: CaseStudy): { label: string; value: string }[] {
  const byLabel = new Map(
    study.glance.map((row) => [row.label.toLowerCase(), row])
  )
  const env = byLabel.get("environment")
  const role = byLabel.get("my role")
  const timeline = byLabel.get("timeline")

  if (env && role && timeline) {
    return [
      { label: "Environment", value: env.value },
      {
        label: "My role · Timeline",
        value: `${role.value} · ${timeline.value}`,
      },
    ]
  }

  return study.glance
    .filter((row) => row.label.toLowerCase() !== "outcome")
    .slice(0, 2)
}

export default function CasesPage() {
  if (!isCasesVisible()) {
    notFound()
  }

  const studies = visibleCaseStudies()
  const industries = Array.from(
    new Set(
      studies
        .map((study) => study.industry)
        .filter((value): value is string => Boolean(value))
    )
  )
  const spannedTopics = Array.from(
    new Set(studies.flatMap((study) => study.topics))
  ).map((slug) => topicBySlug(slug).label)

  return (
    <>
      <PageHeaderBand
        label="Case studies"
        title="Field work, anonymized."
        subline="Real engagements in enterprise healthcare and financial services: the problem, what I did, and what changed."
        aside={
          <div className={`${heroCardClassName} p-7`}>
            <p className="text-[12px] font-semibold tracking-[0.08em] text-label-on-dark uppercase">
              At a glance
            </p>
            <dl className="mt-4 divide-y divide-white/[0.08]">
              <div className="py-3.5 first:pt-0">
                <dt className="text-[12px] font-semibold tracking-[0.06em] text-faint-on-dark uppercase">
                  Case studies
                </dt>
                <dd className="mt-1 text-[16px] font-semibold text-white">
                  {studies.length} published
                </dd>
              </div>
              <div className="py-3.5">
                <dt className="text-[12px] font-semibold tracking-[0.06em] text-faint-on-dark uppercase">
                  Industries
                </dt>
                <dd className="mt-1 text-[15px] leading-[1.5] text-muted-on-dark">
                  {industries.join(" · ")}
                </dd>
              </div>
              <div className="py-3.5 last:pb-0">
                <dt className="text-[12px] font-semibold tracking-[0.06em] text-faint-on-dark uppercase">
                  Topics
                </dt>
                <dd className="mt-1 text-[15px] leading-[1.5] text-muted-on-dark">
                  {spannedTopics.join(" · ")}
                </dd>
              </div>
            </dl>
          </div>
        }
      />

      <section className="py-16 md:py-24">
        <Container>
          <div className="flex flex-col gap-6">
            {studies.map((study) => {
              const topic = primaryTopic(study)
              const facts = caseCardFacts(study)
              return (
                <article key={study.slug}>
                  <Link
                    href={`/cases/${study.slug}/`}
                    className="card-hover flex flex-col overflow-hidden rounded-[20px] bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand lg:flex-row"
                  >
                    <div className="flex min-w-0 flex-1 flex-col p-8">
                      <p className="text-[14px] font-semibold text-brand">
                        {study.industry ? `${study.industry} · ` : ""}
                        {topic.label} · {study.minutes} min
                      </p>
                      <h2 className="mt-3 text-[24px] leading-[1.2] font-semibold tracking-[-0.02em] text-ink sm:text-[28px]">
                        {study.title}
                      </h2>
                      <p className="mt-3.5 max-w-[560px] flex-1 text-[16px] leading-[1.6] text-body sm:text-[17px]">
                        {study.excerpt}
                      </p>
                      <span className="mt-7 inline-block text-[15px] font-semibold text-brand">
                        Read the case →
                      </span>
                    </div>

                    <div className="flex flex-col justify-between gap-5 border-t border-line bg-surface p-8 lg:w-[360px] lg:shrink-0 lg:border-t-0 lg:border-l">
                      <div className="space-y-5">
                        {facts.map((fact) => (
                          <div key={fact.label}>
                            <p className="text-[12px] font-semibold tracking-[0.06em] text-meta uppercase">
                              {fact.label}
                            </p>
                            <p className="mt-1 text-[15px] leading-[1.5] text-ink">
                              {fact.value}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="rounded-[12px] border border-[#DCE6FB] bg-white px-4 py-3.5">
                        <p className="text-[12px] font-bold tracking-[0.06em] text-brand uppercase">
                          OUTCOME
                        </p>
                        <p className="mt-1.5 text-[15px] leading-[1.45] font-semibold text-ink">
                          {study.outcome}
                        </p>
                      </div>
                    </div>
                  </Link>
                </article>
              )
            })}
          </div>
        </Container>
      </section>

      <CtaBanner
        heading="Have a problem that looks like one of these?"
        description="I'm open to new roles in agent and data security."
      />
    </>
  )
}
