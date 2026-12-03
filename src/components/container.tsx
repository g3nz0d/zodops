import type { ElementType, ReactNode } from "react"

import { cn } from "@/lib/utils"

export const containerClassName =
  "mx-auto w-full max-w-[1536px] px-6 md:px-10 xl:px-16"

export function Container({
  as: Component = "div",
  className,
  children,
}: {
  as?: ElementType
  className?: string
  children: ReactNode
}) {
  return (
    <Component className={cn(containerClassName, className)}>
      {children}
    </Component>
  )
}
