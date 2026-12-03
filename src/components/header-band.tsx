import type { ReactNode } from "react"

import {
  HeaderLogoLink,
  HeaderNavGroup,
  SiteHeader,
} from "@/components/site-header"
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
      <div className="container-page pt-12 pb-14 sm:pt-16 sm:pb-[72px]">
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
      </div>
    </HeaderBand>
  )
}

/**
 * Header band variant for the Home hero where the right-hand card column
 * shares the exact desktop grid track with the header nav group so their
 * horizontal centers line up without a hard-coded pixel offset.
 */
export function AlignedHeroHeaderBand({
  left,
  right,
}: {
  left: ReactNode
  right: ReactNode
}) {
  return (
    <section className="header-band-bg w-full text-white">
      <div className="container-page grid grid-cols-[auto_1fr] items-center lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-x-14">
        <div className="flex h-[76px] items-center">
          <HeaderLogoLink />
        </div>
        <div className="flex h-[76px] items-center justify-end">
          <HeaderNavGroup />
        </div>

        <div className="col-span-2 pt-10 pb-8 lg:col-span-1 lg:py-[72px] lg:self-center">
          {left}
        </div>
        <div className="col-span-2 pb-14 lg:col-span-1 lg:py-[72px] lg:self-center lg:justify-self-center">
          {right}
        </div>
      </div>
    </section>
  )
}
