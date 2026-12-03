import type { Metadata } from "next"

import { Container } from "@/components/container"
import { PageHeaderBand } from "@/components/header-band"
import { TopicCard } from "@/components/topic-card"
import { topics } from "@/lib/content"

export const metadata: Metadata = {
  description:
    "Explore ZodOps by topic: agent security, cloud security, data security, field notes, and security automation.",
}

export default function TechPage() {
  const [lead, ...rest] = topics

  return (
    <>
      <PageHeaderBand
        label="Topics"
        title="Choose your front line."
        subline="Each topic pairs deep write-ups with battle-tested playbooks."
      />
      <section className="py-[var(--section-py)]">
        <Container>
          <div className="space-y-[var(--grid-gap)]">
            {lead ? <TopicCard topic={lead} featured /> : null}
            <div className="grid grid-cols-1 gap-[var(--grid-gap)] md:grid-cols-2">
              {rest.map((topic) => (
                <TopicCard key={topic.slug} topic={topic} />
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
