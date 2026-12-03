import type { Metadata } from "next"
import { Suspense } from "react"

import { ArticlesIndex } from "@/components/articles-index"
import { Container } from "@/components/container"
import { PageHeaderBand } from "@/components/header-band"
import { publishedArticles } from "@/lib/content"

export const metadata: Metadata = {
  description:
    "Implementation-level articles on agent security, data security, field notes, and security automation.",
}

export default function ArticlesPage() {
  return (
    <>
      <PageHeaderBand
        label={`Articles · ${publishedArticles.length} published`}
        title="The playbook I wish I'd had."
        subline="Implementation-level guides for securing cloud, data and agents."
      />

      <section className="py-[var(--section-py)]">
        <Container>
          <Suspense
            fallback={
              <p className="text-body">
                {publishedArticles.length > 0
                  ? "Loading articles…"
                  : "First essays are in progress. Check back soon."}
              </p>
            }
          >
            <ArticlesIndex />
          </Suspense>
        </Container>
      </section>
    </>
  )
}
