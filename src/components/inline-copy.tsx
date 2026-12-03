export function InlineCopy({
  text,
  inTable = false,
}: {
  text: string
  inTable?: boolean
}) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g)

  return (
    <>
      {parts.map((part, index) => {
        if (part.length >= 2 && part.startsWith("`") && part.endsWith("`")) {
          const code = part.slice(1, -1)
          if (inTable) {
            return (
              <code
                key={index}
                className="font-mono text-[13px] text-[#1E4FC2]"
              >
                {code}
              </code>
            )
          }
          return (
            <code
              key={index}
              className="rounded-[6px] border border-[#DCE6FB] bg-white px-1.5 py-0.5 font-mono text-[14px] text-ink"
            >
              {code}
            </code>
          )
        }
        if (part.length >= 4 && part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={index} className="font-semibold text-ink">
              {part.slice(2, -2)}
            </strong>
          )
        }
        return part
      })}
    </>
  )
}
