import { cn } from "@/lib/utils"

export function LogoMark({
  className,
  theme = "dark",
}: {
  className?: string
  theme?: "dark" | "light"
}) {
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={
        theme === "dark" ? "/zodops-mark-dark.svg" : "/zodops-mark-light.svg"
      }
      alt=""
      width={32}
      height={32}
      className={cn("size-8 object-contain", className)}
      aria-hidden="true"
    />
  )
}

export function Logo({
  className,
  theme = "dark",
}: {
  className?: string
  theme?: "dark" | "light"
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark theme={theme} className="size-8 shrink-0" />
      <span className="text-[17px] font-semibold tracking-tight">
        <span className={theme === "dark" ? "text-white" : "text-ink"}>Zod</span>
        <span className={theme === "dark" ? "text-brand-light" : "text-brand"}>
          Ops
        </span>
      </span>
    </span>
  )
}
