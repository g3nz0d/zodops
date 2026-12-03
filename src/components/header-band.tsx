import type { ReactNode } from "react"

import { Container } from "@/components/container"
import { SiteHeader } from "@/components/site-header"
import { cn } from "@/lib/utils"

export const heroCardClassName =
  "w-full max-w-full overflow-hidden rounded-[18px] border border-[rgba(126,166,255,0.28)] bg-[rgba(7,12,22,0.85)] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)]"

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
  aside,
  children,
}: {
  label?: ReactNode
  title: ReactNode
  subline?: ReactNode
  titleClassName?: string
  aside?: ReactNode
  children?: ReactNode
}) {
  return (
    <HeaderBand>
      <Container className="flex items-center py-16 lg:min-h-[560px] lg:py-24">
        <div className="grid w-full grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className={cn("min-w-0", aside ? "lg:col-span-7" : "lg:col-span-12")}>
            {label ? (
              <p className="text-[14px] font-semibold text-label-on-dark">
                {label}
              </p>
            ) : null}
            <h1
              className={cn(
                "mt-3 text-[44px] leading-[1.08] font-semibold tracking-[-0.02em] text-balance text-white sm:text-[64px] lg:text-[72px]",
                !label && "mt-0",
                titleClassName
              )}
            >
              {title}
            </h1>
            {subline ? (
              <p className="mt-5 max-w-[600px] text-[18px] leading-[1.55] text-muted-on-dark sm:text-[22px]">
                {subline}
              </p>
            ) : null}
            {children}
          </div>
          {aside ? <div className="min-w-0 lg:col-span-5">{aside}</div> : null}
        </div>
      </Container>
    </HeaderBand>
  )
}
