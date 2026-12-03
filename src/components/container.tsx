import type { ElementType, ReactNode } from "react"

import { cn } from "@/lib/utils"

export const containerClassName = "w-full px-[clamp(24px,5vw,112px)]"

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
