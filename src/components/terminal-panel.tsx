import { site } from "@/lib/site"
import { publishedArticles } from "@/lib/content"
import { cn } from "@/lib/utils"

export type TerminalLineKind =
  | "cmd"
  | "dim"
  | "ok"
  | "warn"
  | "err"
  | "out"
  | "blank"

export type TerminalLine = {
  kind: TerminalLineKind
  text: string
}

export const postureLines: TerminalLine[] = [
  { kind: "cmd", text: "$ scan --scope cluster --fail-on high" },
  { kind: "dim", text: "scanning 42 workloads · 6 namespaces" },
  { kind: "ok", text: "✓  image digest pinned          38/42" },
  { kind: "warn", text: "!  privileged containers        2" },
  { kind: "err", text: "✗  secrets in env               1" },
  { kind: "blank", text: "" },
  { kind: "cmd", text: "$ kubectl get ns --show-labels" },
  { kind: "dim", text: "NAME             STATUS   AGE" },
  { kind: "out", text: "prod             Active   412d" },
  { kind: "out", text: "build            Active   89d" },
  { kind: "blank", text: "" },
  { kind: "cmd", text: "$ dlp policy diff --from main" },
  { kind: "ok", text: "+  block exfil via object store" },
  { kind: "warn", text: "~  classify unstructured at rest" },
  { kind: "out", text: "   posture score  72 → 81" },
]

const kindClass: Record<TerminalLineKind, string> = {
  cmd: "text-[#7eb6ff]",
  ok: "text-[#7ddea0]",
  warn: "text-[#f0c674]",
  err: "text-[#f09797]",
  dim: "text-white/40",
  out: "text-navy-foreground/80",
  blank: "text-navy-foreground/80",
}

export function TerminalPanel({
  title = "~/notes/posture.sh",
  lines = postureLines,
  showStats = true,
  fit = false,
}: {
  title?: string
  lines?: TerminalLine[]
  showStats?: boolean
  fit?: boolean
}) {
  return (
    <div
      className={cn(
        "w-full max-w-full rounded-[14px] border border-line shadow-[0_12px_40px_-18px_rgba(11,18,32,0.28)]",
        showStats ? "bg-white" : "bg-ink"
      )}
    >
      <div
        className={cn(
          "min-w-0 rounded-[13px] bg-ink px-5 pt-5 pb-6",
          fit && "terminal-fit-body"
        )}
      >
        <div className="mb-4 flex items-center gap-2">
          <span className="size-[10px] rounded-full bg-[#ff5f57]" />
          <span className="size-[10px] rounded-full bg-[#febc2e]" />
          <span className="size-[10px] rounded-full bg-[#28c840]" />
          <TerminalPromptIcon />
          <span className="font-mono text-[11px] tracking-[0.12em] text-white/50 uppercase">
            {title}
          </span>
        </div>
        <pre
          className={cn(
            "font-mono leading-[1.8]",
            fit ? "terminal-pre-fit" : "overflow-x-auto text-[12px]"
          )}
        >
          {lines.map((line, index) => (
            <div key={`${line.text}-${index}`} className={kindClass[line.kind]}>
              {line.text || "\u00A0"}
            </div>
          ))}
        </pre>
      </div>
      {showStats ? (
        <div className="grid grid-cols-3 divide-x divide-line">
          <Stat value={`${site.years}`} label="Years" />
          <Stat value={`${site.domains}`} label="Domains" />
          <Stat value={`${publishedArticles.length}`} label="Articles" />
        </div>
      ) : null}
    </div>
  )
}

function TerminalPromptIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="ml-1.5 size-3.5 shrink-0 text-[#7ddea0]"
      aria-hidden
    >
      <path
        d="M3.2 4.2 7.1 8 3.2 11.8M8.4 12.4H13"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="px-2 py-4 text-center sm:py-5">
      <div className="text-lg font-semibold tracking-tight text-ink sm:text-xl">
        {value}
      </div>
      <div className="mt-0.5 text-[10px] font-medium tracking-[0.16em] text-meta uppercase">
        {label}
      </div>
    </div>
  )
}
