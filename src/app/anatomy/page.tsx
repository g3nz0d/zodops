import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { Container } from "@/components/container"
import { PageHeaderBand } from "@/components/header-band"
import { InlineCopy } from "@/components/inline-copy"
import {
  anatomyStackLabel,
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

  return (
    <>
      <PageHeaderBand
        label="Anatomy · config teardowns"
        title="Real configs, dissected."
        subline="Teardowns of real configurations. What they grant, and the line you'd change. Not tutorials."
      />

      <section className="py-[var(--section-py)]">
        <Container>
          {items.length > 0 ? (
            <div className="grid grid-cols-1 gap-[var(--grid-gap)] md:grid-cols-2 3xl:grid-cols-3">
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
                      <div className="overflow-x-auto bg-ink px-[var(--card-pad)] py-6 font-mono text-[14px] leading-[1.8]">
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

                      <div className="flex flex-1 flex-col p-[var(--card-pad)]">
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
