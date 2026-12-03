import type { ElementType, ReactNode } from "react"

import { cn } from "@/lib/utils"

export const containerClassName = "mx-auto w-full max-w-[1280px] px-5 sm:px-8"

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
