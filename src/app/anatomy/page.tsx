import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { Container } from "@/components/container"
import { heroCardClassName, PageHeaderBand } from "@/components/header-band"
import { InlineCopy } from "@/components/inline-copy"
import {
  anatomyStackLabel,
  getAnatomy,
  isAnatomyVisible,
  primaryAnatomyTopic,
  visibleAnatomies,
} from "@/lib/anatomy"

export function generateMetadata(): Metadata {
  if (!isAnatomyVisible()) {
    return {}
  }
  return {
    title: "Anatomy · ZodOps",
    description:
      "Teardowns of real configurations: what they grant, and the line you would change.",
    openGraph: {
      title: "Anatomy · ZodOps",
      description:
        "Teardowns of real configurations: what they grant, and the line you would change.",
      type: "website",
    },
  }
}

export default function AnatomyPage() {
  if (!isAnatomyVisible()) {
    notFound()
  }

  const items = visibleAnatomies()
  const featured = getAnatomy("sites-read-all-is-the-index") ?? items[0]

  return (
    <>
      <PageHeaderBand
        label="Anatomy · config teardowns"
        title="Real configs, dissected."
        subline={
          <>
            <span className="block">Teardowns of real configurations.</span>
            <span className="block">
              What they grant, and the line you&apos;d change.
            </span>
            <span className="block">Not tutorials.</span>
          </>
        }
        aside={
          featured ? (
            <div className={`${heroCardClassName} p-8`}>
              <div className="border-b border-white/[0.08] pb-6">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[12px] font-semibold tracking-[0.08em] text-label-on-dark uppercase">
                    Config teardown
                  </span>
                  <span className="shrink-0 rounded-full border border-[rgba(47,111,237,0.6)] bg-[rgba(47,111,237,0.25)] px-2.5 py-0.5 text-[12px] font-medium text-white">
                    {anatomyStackLabel[featured.stack]}
                  </span>
                </div>

                <div className="mt-4 overflow-x-auto font-mono text-[12.5px] leading-[1.8]">
                  <div className="whitespace-nowrap text-[#5B6B82]">
                    {featured.configSnippet.comment}
                  </div>
                  <div className="mt-1 inline-block rounded-md bg-[rgba(252,165,165,0.1)] px-2 py-0.5 whitespace-nowrap">
                    <span className="font-medium text-[#FCA5A5]">
                      {featured.configSnippet.key}
                    </span>{" "}
                    <span className="text-[#9DBBFF]">
                      {featured.configSnippet.value}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <p className="text-[15px] leading-[1.55] text-muted-on-dark">
                  <span className="font-semibold text-[#FF7A7A]">
                    The miss:
                  </span>{" "}
                  the agent reads the tenant, not the site the user opened.
                </p>
                <div className="mt-5">
                  <Link
                    href={`/anatomy/${featured.slug}/`}
                    className="inline-flex items-center text-[14px] font-semibold text-brand-light hover:underline"
                  >
                    Read the teardown →
                  </Link>
                </div>
              </div>
            </div>
          ) : null
        }
      />

      <section className="py-16 md:py-24">
        <Container>
          {items.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {items.map((item) => {
                const topic = primaryAnatomyTopic(item)
                const miss = item.glance.find(
                  (row) => row.label.toLowerCase() === "the miss"
                )
                return (
                  <article key={item.slug} className="h-full min-w-0">
                    <Link
                      href={`/anatomy/${item.slug}/`}
                      className="card-hover flex h-full min-w-0 flex-col overflow-hidden rounded-[20px] bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
                    >
                      <div className="overflow-x-auto bg-ink px-8 py-6 font-mono text-[14px] leading-[1.8]">
                        <div className="whitespace-nowrap text-[#5B6B82]">
                          {item.configSnippet.comment}
                        </div>
                        <div className="whitespace-nowrap">
                          <span className="text-[#FCA5A5]">
                            {item.configSnippet.key}
                          </span>{" "}
                          <span className="text-[#9DBBFF]">
                            {item.configSnippet.value}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col p-8">
                        <p className="text-[13px] font-semibold text-brand">
                          {anatomyStackLabel[item.stack]} · {topic.label} ·{" "}
                          {item.minutes} min
                        </p>
                        <h2 className="mt-2.5 text-[22px] leading-[1.25] font-semibold tracking-[-0.015em] text-ink">
                          {item.title}
                        </h2>
                        <p className="mt-3 flex-1 whitespace-pre-line text-[16px] leading-[1.6] text-body">
                          {item.excerpt}
                        </p>
                        {miss ? (
                          <p className="mt-6 border-t border-line pt-4 text-[14px] leading-[1.55] text-body">
                            <span className="font-bold text-[#B42318]">
                              The miss:
                            </span>{" "}
                            <InlineCopy text={miss.value} />
                          </p>
                        ) : null}
                      </div>
                    </Link>
                  </article>
                )
              })}
            </div>
          ) : (
            <p className="text-body">
              First teardowns are in progress. Check back soon.
            </p>
          )}
        </Container>
      </section>
    </>
  )
}
