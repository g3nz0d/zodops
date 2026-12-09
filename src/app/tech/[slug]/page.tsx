import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { ArticleCard } from "@/components/article-card"
import { CaseStudyCard } from "@/components/case-study-card"
import { Container } from "@/components/container"
import { PageHeaderBand } from "@/components/header-band"
import { articlesByTopic, getTopic, topicSlugs } from "@/lib/content"
import { collapseWhitespace } from "@/lib/utils"
import { casesByTopic } from "@/lib/work"

type Props = PageProps<"/tech/[slug]">

export function generateStaticParams() {
  return topicSlugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params
  const topic = getTopic(slug)
  if (!topic) {
    return {}
  }
  return {
    description: collapseWhitespace(topic.longDescription),
  }
}

export default async function TopicPage({ params }: Props) {
  const { slug } = await params
  const topic = getTopic(slug)
  if (!topic) {
    notFound()
  }

  const posts = articlesByTopic(topic.slug)
  const studies = casesByTopic(topic.slug)

  return (
    <>
      <PageHeaderBand
        label={
          <span>
            <Link href="/tech/" className="hover:underline">
              Topics
            </Link>
            {" / "}
            {topic.label}
          </span>
        }
        title={topic.name}
        subline={topic.longDescription}
      />

      <section className="py-16 md:py-24">
        <Container>
          <div>
            <h2 className="text-[28px] font-semibold tracking-[-0.02em] text-brand">
              Articles on {topic.name}
            </h2>
            {posts.length === 0 ? (
              <p className="prose-lines mt-10 text-body">
                {"First articles in progress.\nCheck back soon."}
              </p>
            ) : (
              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                {posts.map((article) => (
                  <ArticleCard key={article.slug} article={article} />
                ))}
              </div>
            )}
          </div>

          {studies.length > 0 ? (
            <div className="mt-16 md:mt-24">
              <h2 className="text-[28px] font-semibold tracking-[-0.02em] text-brand">
                Cases on {topic.name}
              </h2>
              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                {studies.map((study) => (
                  <CaseStudyCard key={study.slug} study={study} />
                ))}
              </div>
            </div>
          ) : null}
        </Container>
      </section>
    </>
  )
}
