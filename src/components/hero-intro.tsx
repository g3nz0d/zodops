import Link from "next/link"

import { site } from "@/lib/site"

export function HeroIntro() {
  return (
    <div className="max-w-[600px]">
      <p className="flex items-center gap-2.5 text-[18px] font-medium text-label-on-dark">
        <span
          className="inline-block size-2 shrink-0 rounded-full bg-[#4ADE80]"
          aria-hidden="true"
        />
        <span>{site.role}</span>
      </p>

      <h1 className="mt-4 text-[40px] leading-[1.15] font-semibold tracking-[-0.02em] text-white sm:text-[50px]">
        Zodi Tagedini
      </h1>

      <p className="mt-5 max-w-[600px] text-[18px] leading-[1.55] text-muted-on-dark sm:text-[20px]">
        <span className="block">
          Thirteen years securing cloud and data for enterprises.
        </span>
        <span className="mt-1 block">
          Now I write about securing what AI agents can reach —
          implementation-level, verified, no slideware.
        </span>
      </p>

      <div className="mt-10 flex flex-wrap items-center gap-3.5">
        <Link
          href="/articles/"
          className="inline-flex items-center justify-center rounded-[11px] bg-brand px-6 py-[15px] text-[15px] leading-none font-semibold text-white transition-colors hover:bg-[#235bd4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light"
        >
          Read the latest →
        </Link>
        <Link
          href="/cases/"
          className="inline-flex items-center justify-center rounded-[11px] border border-white/[0.22] bg-transparent px-6 py-[15px] text-[15px] leading-none font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/[0.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light"
        >
          See the case studies
        </Link>
      </div>
    </div>
  )
}

const scannerFindings = [
  {
    severity: "CRITICAL",
    severityClassName: "text-[#FF7A7A] font-medium",
    message: "GitHub token in plaintext env",
    server: "github",
  },
  {
    severity: "MEDIUM",
    severityClassName: "text-[#F0C674]",
    message: "unpinned npx package",
    server: "filesystem",
  },
  {
    severity: "MEDIUM",
    severityClassName: "text-[#F0C674]",
    message: "filesystem root: /",
    server: "filesystem",
  },
] as const

export function AgentScannerCard() {
  return (
    <div className="max-w-full overflow-hidden rounded-[18px] border border-[rgba(126,166,255,0.28)] bg-[rgba(7,12,22,0.85)] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)]">
      <div className="border-b border-white/[0.08] px-5 pt-6 pb-5 sm:px-[26px]">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="pulse-dot shrink-0" aria-hidden="true" />
            <span className="text-[12px] font-semibold tracking-[0.08em] text-label-on-dark uppercase">
              BUILDING NOW
            </span>
          </div>
          <span className="shrink-0 rounded-full border border-[rgba(47,111,237,0.6)] bg-[rgba(47,111,237,0.25)] px-2.5 py-0.5 text-[12px] font-medium text-white">
            Coming soon
          </span>
        </div>

        <h2 className="mt-3.5 text-[24px] leading-tight font-semibold tracking-[-0.015em] text-white sm:text-[26px]">
          Agent config scanner
        </h2>
        <p className="mt-2 text-[15px] leading-[1.5] text-muted-on-dark sm:w-0 sm:min-w-full">
          Finds risky MCP and AI-agent configs without ever running them.
        </p>
      </div>

      <div className="px-5 pt-[18px] pb-[22px] sm:px-[26px]">
        <div className="overflow-x-auto font-mono text-[11px] leading-[1.9] sm:text-[12.5px]">
          <div className="text-[#7EB6FF]">$ scan ./mcp.json</div>
          <div className="mt-1 space-y-0.5">
            {scannerFindings.map((row) => (
              <div
                key={`${row.severity}-${row.message}`}
                className="flex items-baseline whitespace-nowrap"
              >
                <span className={`w-[60px] shrink-0 sm:w-[72px] ${row.severityClassName}`}>
                  {row.severity}
                </span>
                <span className="text-white/90">{row.message}</span>
                <span className="ml-auto pl-3 text-[#8C9AB0] sm:pl-5">{row.server}</span>
              </div>
            ))}
          </div>
          <div className="mt-1.5 text-[#7DDEA0]">
            3 findings · 0 servers started
          </div>
        </div>

        <div className="mt-4 border-t border-white/[0.08] pt-3.5">
          <p className="text-[13px] leading-[1.55] text-muted-on-dark sm:w-0 sm:min-w-full">
            <span className="font-semibold text-label-on-dark">Coming:</span>{" "}
            AI explanations and fixes, poisoned-tool detection, and
            cross-server leak paths.
          </p>
          <p className="mt-2.5 font-mono text-[11px] leading-[1.5] text-[#6B7280] italic sm:w-0 sm:min-w-full">
            Example output. Checks may change before launch.
          </p>
        </div>
      </div>
    </div>
  )
}
