export function CodeBlock({
  caption,
  code,
  changedLines,
  changedNote,
}: {
  caption?: string
  code: string
  changedLines?: number[]
  changedNote?: string
}) {
  const changed = new Set(changedLines ?? [])
  const lines = code.split("\n")

  return (
    <div>
      {changed.size > 0 ? (
        <p className="prose-lines mb-2 text-[14px] leading-relaxed text-meta">
          <span className="font-medium text-[#ED7014]">Orange</span>{" "}
          {changedNote ?? "marks what changed from the config above."}
        </p>
      ) : null}
      <figure className="overflow-hidden rounded-[14px] border border-line bg-ink">
        {caption ? (
          <figcaption className="border-b border-white/[0.08] px-4 py-2.5 font-mono text-[12px] text-faint-on-dark">
            {caption}
          </figcaption>
        ) : null}
        <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-[1.7] text-navy-foreground">
          {changed.size === 0
            ? code
            : lines.map((line, index) => (
                <span
                  key={index}
                  className={
                    changed.has(index + 1) ? "text-[#ED7014]" : undefined
                  }
                >
                  {line}
                  {index < lines.length - 1 ? "\n" : null}
                </span>
              ))}
        </pre>
      </figure>
    </div>
  )
}
