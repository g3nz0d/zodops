import type { Metadata } from "next"

import { Container } from "@/components/container"
import { CtaBanner } from "@/components/cta-banner"
import { HeaderBand } from "@/components/header-band"
import { TerminalPanel, type TerminalLine } from "@/components/terminal-panel"
import { publishedArticles } from "@/lib/content"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  description:
    "Background on ZodOps — security architecture across cloud, containers, and data protection.",
}

const aboutLines: TerminalLine[] = [
  { kind: "cmd", text: "$ whoami --history" },
  { kind: "out", text: "13y     security architecture · cloud & data protection" },
  { kind: "out", text: "core    cloud security, data security, security automation" },
  { kind: "out", text: "scope   enterprise accounts, large environments" },
  { kind: "out", text: "focus   data & agent security" },
  { kind: "blank", text: "" },
  { kind: "cmd", text: "$ cat credentials.log" },
  { kind: "ok", text: "+  AWS Certified Cloud Practitioner — AWS" },
  { kind: "ok", text: "+  Certified DSPM Architect — Cyera" },
  { kind: "blank", text: "" },
  { kind: "cmd", text: "$ ls ./currently/" },
  { kind: "out", text: "studying/   CompTIA SecAI+ Certification" },
  { kind: "out", text: "studying/   Azure Admin Associate Certification" },
  { kind: "out", text: "studying/   AWS Certified Solutions Architect" },
  { kind: "blank", text: "" },
  { kind: "cmd", text: "$ cat reach.txt" },
  { kind: "out", text: "→  linkedin.com/in/ztagedini" },
]

export default function AboutPage() {
  return (
    <>
      <HeaderBand>
        <Container className="flex items-stretch pt-16 lg:min-h-[560px] lg:pt-0">
          <div className="grid w-full grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="flex min-w-0 flex-col justify-center lg:col-span-7 lg:py-16">
              <p className="text-[14px] font-semibold text-label-on-dark">
                About · Zodi Tagedini
              </p>
              <h1 className="mt-3 text-[40px] leading-[1.1] font-semibold tracking-[-0.02em] text-balance text-white sm:text-[56px]">
                Now securing what agents can touch.
              </h1>
              <p className="mt-5 max-w-[600px] text-[18px] leading-[1.55] text-muted-on-dark sm:text-[22px]">
                <span className="block">Enterprise security architect.</span>
                <span className="block">Military veteran.</span>
                <span className="block">Based in San Diego.</span>
              </p>

              <div className="mt-8 flex flex-wrap items-start gap-x-10 gap-y-5 xl:gap-x-12">
                <div>
                  <div className="text-[30px] leading-tight font-semibold tracking-[-0.02em] text-white">
                    {site.years}
                  </div>
                  <div className="mt-1 text-[14px] text-faint-on-dark">
                    years in security
                  </div>
                </div>
                <div>
                  <div className="text-[30px] leading-tight font-semibold tracking-[-0.02em] text-white">
                    8+
                  </div>
                  <div className="mt-1 text-[14px] text-faint-on-dark">
                    industries
                  </div>
                </div>
                <div>
                  <div className="text-[30px] leading-tight font-semibold tracking-[-0.02em] text-white">
                    {publishedArticles.length}
                  </div>
                  <div className="mt-1 text-[14px] text-faint-on-dark">
                    articles published
                  </div>
                </div>
                <div>
                  <a
                    href={site.book.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    title={site.book.title}
                    className="group inline-block rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-light"
                  >
                    <div className="text-[30px] leading-tight font-semibold tracking-[-0.02em] text-white transition-colors group-hover:text-brand-light">
                      1 ↗
                    </div>
                    <div className="mt-1 text-[14px] text-faint-on-dark transition-colors group-hover:text-white">
                      published book
                    </div>
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-end lg:col-span-5 lg:pt-12">
              <div className="relative h-[420px] w-full overflow-hidden rounded-t-[24px] lg:h-[512px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/zodi.jpg"
                  alt="Zodi Tagedini"
                  width={470}
                  height={512}
                  className="size-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to bottom, transparent 55%, #0B1220)",
                  }}
                />
              </div>
            </div>
          </div>
        </Container>
      </HeaderBand>

      <section className="py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-start lg:gap-x-[112px] lg:gap-y-0">
            <div className="min-w-0 space-y-7 text-[17px] leading-[1.75] text-prose">
              <p className="text-[24px] leading-[1.35] font-semibold tracking-[-0.015em] text-ink sm:text-[26px]">
                I&rsquo;m Zodi, a security architect and military veteran based
                in San Diego.
              </p>
              <p>
                For 13 years I&rsquo;ve built security controls that have to
                work in the real world, not just on a whiteboard.
              </p>
              <p>
                Most of that time has been spent inside enterprise cloud,
                DevOps, container, and data-protection programs, where the
                stakes cut both ways. A bad control slows thousands of
                engineers. A missing one exposes everything they ship. The craft
                is finding the line that protects the business without getting
                in its way.
              </p>
              <p>
                Today that same problem has a new shape. Agents read your data,
                call your tools, and act with credentials of their own. The
                question is no longer just who has access&hellip;it&rsquo;s what
                an agent can do with it. That&rsquo;s where I spend my time now:
                agent permissions, tool and MCP trust, and keeping sensitive
                data from flowing where it shouldn&rsquo;t.
              </p>
              <p>
                ZodOps is my working notebook. Inside are write-ups on image
                provenance, IAM graphs, admission policy, DSPM, DLP, and agent
                security. Each one aims to be practical enough to use and
                specific enough to build on. My rule of thumb: if a design
                can&rsquo;t be committed to a repo, it isn&rsquo;t finished.
              </p>
              <p>
                If you&rsquo;re building in agent or data security, or wrestling
                with a control that keeps getting bypassed, I&rsquo;d love to
                hear about it.
              </p>
              <p>Ping me and let&rsquo;s talk shop.</p>
            </div>

            <div className="min-w-0 space-y-6">
              <TerminalPanel
                title="~/about/zodi.sh"
                lines={aboutLines}
                showStats={false}
              />

              <div className="rounded-[20px] border border-line bg-white p-8">
                <p className="text-[12px] font-semibold tracking-[0.06em] text-meta uppercase">
                  INDUSTRIES
                </p>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-body">
                  DoD &amp; federal · Healthcare · Financial services ·
                  Insurance · Energy &amp; utilities · Telecom · Retail ·
                  Education · Tech &amp; SaaS
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CtaBanner
        heading="Building in agent or data security?"
        description="Or wrestling with a control that keeps getting bypassed? Let's talk shop."
      />
    </>
  )
}
