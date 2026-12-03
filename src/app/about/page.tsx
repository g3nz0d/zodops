import type { Metadata } from "next"

import { Container } from "@/components/container"
import { CtaBanner } from "@/components/cta-banner"
import {
  HeaderBand,
  heroH1ClassName,
  heroRowClassName,
} from "@/components/header-band"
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
        <Container className="py-16 lg:py-[88px]">
          <div className={heroRowClassName}>
            <div className="min-w-0">
              <p className="text-[14px] font-semibold text-label-on-dark">
                About · Zodi Tagedini
              </p>
              <h1 className={heroH1ClassName}>
                Securing what AI agents can reach.
              </h1>

              <p className="mt-6 max-w-[640px] text-[18px] leading-[1.55] text-muted-on-dark sm:text-[22px]">
                <span className="block">Hi - I&apos;m Zodi.</span>
                <span className="block">Enterprise Security Architect.</span>
                <span className="block">Military veteran.</span>
                <span className="block">San Diegan.</span>
              </p>

              <div className="mt-8 flex flex-wrap items-start gap-x-10 gap-y-5 xl:gap-x-12">
                <div>
                  <div className="text-[30px] leading-tight font-semibold tracking-[-0.02em] text-brand">
                    {site.years}
                  </div>
                  <div className="mt-1 text-[14px] text-label-on-dark">
                    years in security
                  </div>
                </div>
                <div>
                  <div className="text-[30px] leading-tight font-semibold tracking-[-0.02em] text-brand">
                    8+
                  </div>
                  <div className="mt-1 text-[14px] text-label-on-dark">
                    industries
                  </div>
                </div>
                <div>
                  <div className="text-[30px] leading-tight font-semibold tracking-[-0.02em] text-brand">
                    {publishedArticles.length}
                  </div>
                  <div className="mt-1 text-[14px] text-label-on-dark">
                    articles published
                  </div>
                </div>
                <div>
                  <a
                    href={site.book.href}
                    target="_blank"
                    rel="noopener"
                    title={site.book.title}
                    className="group inline-block rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-light"
                  >
                    <div className="text-[30px] leading-tight font-semibold tracking-[-0.02em] text-brand transition-colors group-hover:text-[#5B8DEF]">
                      1 ↗
                    </div>
                    <div className="mt-1 text-[14px] text-label-on-dark group-hover:underline">
                      published book
                    </div>
                  </a>
                </div>
              </div>
            </div>

            <div className="min-w-0">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-[24px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/zodi.jpg"
                  alt="Zodi Tagedini"
                  width={440}
                  height={550}
                  className="size-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </Container>
      </HeaderBand>

      <section className="py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-y-12 xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] xl:items-start xl:gap-x-[64px] xl:gap-y-0">
            <div className="about-story-col min-w-0">
              <p className="about-lead">
                I build security that protects the business without slowing it
                down.
              </p>

              <div className="space-y-7 text-[17px] leading-[1.75] text-prose">
                <p>
                  For 13 years I&rsquo;ve built security controls that have to
                  work in the real world, not just on a whiteboard.
                </p>
                <p>
                  Most of that time has been spent inside enterprise cloud,
                  DevOps, container, and data-protection programs, where the
                  stakes cut both ways. A bad control slows thousands of
                  engineers. A missing one exposes everything they ship. The
                  craft is finding the line that protects the business without
                  getting in its way.
                </p>
                <p>
                  Today that same problem has a new shape. Agents read your
                  data, call your tools, and act with credentials of their own.
                  The question is no longer just who has access&hellip;it&rsquo;s
                  what an agent can do with it. That&rsquo;s where I spend my
                  time now: agent permissions, tool and MCP trust, and keeping
                  sensitive data from flowing where it shouldn&rsquo;t.
                </p>
                <p>
                  ZodOps is my working notebook. Inside are write-ups on image
                  provenance, IAM graphs, admission policy, DSPM, DLP, and agent
                  security. Each one aims to be practical enough to use and
                  specific enough to build on. My rule of thumb: if a design
                  can&rsquo;t be committed to a repo, it isn&rsquo;t finished.
                </p>
                <p>
                  If you&rsquo;re building in agent or data security, or
                  wrestling with a control that keeps getting bypassed,
                  I&rsquo;d love to hear about it.
                </p>
                <p>Ping me and let&rsquo;s talk shop.</p>
              </div>
            </div>

            <div className="min-w-0 w-full max-w-[720px] space-y-6 xl:max-w-none">
              <TerminalPanel
                title="~/about/zodi.sh"
                lines={aboutLines}
                showStats={false}
                fit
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
