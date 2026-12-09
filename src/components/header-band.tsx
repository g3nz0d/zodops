import type { ReactNode } from "react"

import { Container } from "@/components/container"
import { SiteHeader } from "@/components/site-header"
import { cn } from "@/lib/utils"

export const heroCardClassName =
  "w-full max-w-full overflow-hidden rounded-[18px] border border-[rgba(126,166,255,0.28)] bg-[rgba(7,12,22,0.85)] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)]"

export const heroRowClassName =
  "grid w-full grid-cols-1 gap-12 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:items-center lg:gap-[72px]"

export const heroAsideClassName =
  "min-w-0 lg:flex lg:aspect-[4/5] lg:w-full lg:items-center"

export const heroH1ClassName =
  "mt-4 text-[36px] leading-[1.08] font-semibold tracking-[-0.02em] text-white lg:text-[clamp(34px,3.33vw,48px)] lg:whitespace-nowrap"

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
  sublineClassName,
  aside,
  children,
}: {
  label?: ReactNode
  title: ReactNode
  subline?: ReactNode
  titleClassName?: string
  sublineClassName?: string
  aside?: ReactNode
  children?: ReactNode
}) {
  const textBlock = (
    <div className="min-w-0">
      {label ? (
        <p className="text-[14px] font-semibold text-label-on-dark">{label}</p>
      ) : null}
      <h1
        className={cn(heroH1ClassName, !label && "mt-0", titleClassName)}
      >
        {title}
      </h1>
      {subline ? (
        <p
          className={cn(
            "prose-lines mt-6 max-w-[640px] text-[18px] leading-[1.55] text-muted-on-dark sm:text-[22px]",
            sublineClassName
          )}
        >
          {subline}
        </p>
      ) : null}
      {children}
    </div>
  )

  return (
    <HeaderBand>
      <Container className="py-16 lg:py-[88px]">
        {aside ? (
          <div className={heroRowClassName}>
            {textBlock}
            <div className={heroAsideClassName}>{aside}</div>
          </div>
        ) : (
          textBlock
        )}
      </Container>
    </HeaderBand>
  )
}
