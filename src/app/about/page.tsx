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
        <Container className="pt-[var(--section-py)]">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <div className="lg:pb-12">
              <p className="text-[14px] font-semibold text-label-on-dark">
                About · Zodi Tagedini
              </p>
              <h1 className="mt-3 max-w-[20ch] text-[clamp(36px,3.2vw,64px)] leading-[1.12] font-semibold tracking-[-0.02em] text-white">
                Now securing what agents can touch.
              </h1>
              <p className="mt-4 max-w-[44ch] text-[clamp(18px,1.2vw,22px)] leading-[1.55] text-muted-on-dark">
                Enterprise security architect. Military veteran. Based in San
                Diego.
              </p>
            </div>

            <div className="relative h-[380px] w-full max-w-[320px] shrink-0 overflow-hidden rounded-t-[28px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/zodi.jpg"
                alt="Zodi Tagedini"
                width={320}
                height={380}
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

          <div className="grid grid-cols-2 gap-[var(--grid-gap)] border-t border-white/[0.08] pt-7 pb-[var(--section-py)] sm:grid-cols-4">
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
        </Container>
      </HeaderBand>

      <section className="py-[var(--section-py)]">
        <Container>
          <div className="grid min-w-0 gap-12 lg:grid-cols-[minmax(0,72ch)_clamp(460px,32vw,580px)] lg:items-start lg:justify-between lg:gap-14">
            <div className="max-w-[72ch] space-y-6 text-[19px] leading-[1.75] text-prose">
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

              <blockquote className="mt-8 border-l-[3px] border-brand pl-6 text-[22px] leading-[1.35] font-semibold tracking-[-0.015em] text-ink sm:text-[24px]">
                The model isn&apos;t the risk. Its permissions are.
              </blockquote>
            </div>

            <div className="min-w-0 space-y-6">
              <TerminalPanel
                title="~/about/zodi.sh"
                lines={aboutLines}
                showStats={false}
              />

              <div className="rounded-[20px] border border-line bg-white p-[var(--card-pad)]">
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
