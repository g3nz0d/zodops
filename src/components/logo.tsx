import Image from "next/image"

import { cn } from "@/lib/utils"

export function LogoMark({ className }: { className?: string }) {
  return (
    <Image
      src="/logo.png"
      alt=""
      width={28}
      height={28}
      className={cn("size-7 object-contain", className)}
      aria-hidden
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
      <LogoMark className="size-7 shrink-0" />
      <span className="text-[17px] font-semibold tracking-tight">
        <span className={theme === "dark" ? "text-white" : "text-ink"}>Zod</span>
        <span className={theme === "dark" ? "text-brand-light" : "text-brand"}>
          Ops
        </span>
      </span>
    </span>
  )
}
