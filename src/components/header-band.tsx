import type { ReactNode } from "react"

import { Container } from "@/components/container"
import { SiteHeader } from "@/components/site-header"
import { cn } from "@/lib/utils"

export function HeaderBand({
  children,
  className,
}: {
  children?: ReactNode
  className?: string
}) {
  return (
    <section className={cn("header-band-bg w-full text-white", className)}>
      <SiteHeader />
      {children}
    </section>
  )
}

export function PageHeaderBand({
  label,
  title,
  subline,
  titleClassName,
  children,
}: {
  label?: ReactNode
  title: ReactNode
  subline?: ReactNode
  titleClassName?: string
  children?: ReactNode
}) {
  return (
    <HeaderBand>
      <Container className="py-16 md:py-24">
        {label ? (
          <p className="text-[14px] font-semibold text-label-on-dark">
            {label}
          </p>
        ) : null}
        <h1
          className={cn(
            "mt-3 text-[34px] leading-[1.15] font-semibold tracking-[-0.02em] text-white sm:text-[44px]",
            !label && "mt-0",
            titleClassName
          )}
        >
          {title}
        </h1>
        {subline ? (
          <p className="mt-4 max-w-[720px] text-[18px] leading-[1.55] text-muted-on-dark sm:text-[20px]">
            {subline}
          </p>
        ) : null}
        {children}
      </Container>
    </HeaderBand>
  )
}
