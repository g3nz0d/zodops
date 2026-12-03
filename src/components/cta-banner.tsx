import { Container } from "@/components/container"
import { site } from "@/lib/site"

export function CtaBanner({
  label,
  heading = "Building something bold in agent security?",
  description = "I'm looking for a team building what's next. Let's talk shop.",
}: {
  label?: string
  heading?: string
  description?: string
}) {
  return (
    <section className="pb-[var(--section-py)]">
      <Container>
        <div className="cta-band-bg flex flex-col gap-8 rounded-[28px] p-[var(--card-pad)] sm:p-14 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div className="max-w-2xl">
            {label ? (
              <p className="mb-3 text-[14px] font-semibold text-label-on-dark">
                {label}
              </p>
            ) : null}
            <h2 className="text-[28px] leading-[1.2] font-semibold tracking-[-0.02em] text-white sm:text-[34px]">
              {heading}
            </h2>
            <p className="mt-3 text-[17px] leading-[1.55] text-muted-on-dark sm:text-[18px]">
              {description}
            </p>
          </div>
          <div className="shrink-0">
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center justify-center rounded-[12px] bg-brand px-[26px] py-4 text-[15px] leading-none font-semibold text-white transition-colors hover:bg-[#235bd4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light"
            >
              Connect on LinkedIn →
            </a>
          </div>
        </div>
      </Container>
    </section>
  )
}
