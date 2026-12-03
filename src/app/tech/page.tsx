import type { Metadata } from "next"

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
      <section className="container-page py-16">
        <div className="space-y-5">
          {lead ? <TopicCard topic={lead} featured /> : null}
          <div className="grid gap-5 sm:grid-cols-2">
            {rest.map((topic) => (
              <TopicCard key={topic.slug} topic={topic} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
