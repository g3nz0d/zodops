"use client"

import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, Rss, X } from "lucide-react"

import { Container } from "@/components/container"
import { GithubIcon } from "@/components/github-icon"
import { Logo } from "@/components/logo"
import { isAnatomyVisible } from "@/lib/anatomy"
import { ctaHref, ctaLabel, nav, site } from "@/lib/site"
import { isCasesVisible } from "@/lib/work"
import { cn } from "@/lib/utils"

function useVisibleNav() {
  return nav.filter((item) => {
    if (item.href === "/cases/") return isCasesVisible()
    if (item.href === "/anatomy/") return isAnatomyVisible()
    return true
  })
}

export function HeaderLogoLink({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link
      href="/"
      className="inline-flex items-center rounded-md outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light"
      aria-label="ZodOps home"
      onClick={onNavigate}
    >
      <Logo theme="dark" />
    </Link>
  )
}

export function HeaderNavGroup({ className }: { className?: string }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const items = useVisibleNav()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <>
      <div className={cn("flex items-center", className)}>
        <nav
          aria-label="Primary"
          className="hidden items-center gap-[30px] md:flex"
        >
          {items.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className="text-[14px] font-medium text-muted-on-dark transition-colors outline-none hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-light aria-[current=page]:text-brand aria-[current=page]:underline aria-[current=page]:decoration-brand aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-[6px]"
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-0.5 sm:gap-1 md:ml-6">
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="GitHub"
            className="inline-flex size-9 items-center justify-center rounded-lg text-muted-on-dark transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light"
          >
            <GithubIcon className="size-[18px]" />
          </a>
          <a
            href="/rss.xml"
            aria-label="Subscribe via RSS"
            className="inline-flex size-9 items-center justify-center rounded-lg text-muted-on-dark transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light"
          >
            <Rss className="size-[18px]" aria-hidden="true" />
          </a>
          <a
            href={ctaHref}
            target="_blank"
            rel="noreferrer noopener"
            className="ml-1 inline-flex items-center rounded-[9px] bg-brand px-3 py-[9px] text-[14px] leading-none font-semibold text-white transition-colors hover:bg-[#235bd4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light sm:ml-1.5 sm:px-4"
          >
            {ctaLabel}
          </a>
          <button
            type="button"
            className="ml-0.5 inline-flex size-9 items-center justify-center rounded-lg text-muted-on-dark transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-light md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open && typeof document !== "undefined"
        ? createPortal(
            <div
              id="mobile-nav"
              className="fixed inset-0 z-[1000] md:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
            >
              <button
                type="button"
                className="absolute inset-0 bg-[#05080F]/80 backdrop-blur-sm"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
              />
              <nav className="absolute inset-y-0 right-0 flex w-[min(100%,20rem)] flex-col border-l border-white/10 bg-[#0B1220] px-6 pt-5 pb-8 shadow-[0_0_60px_rgba(0,0,0,0.6)]">
                <div className="mb-8 flex h-11 items-center justify-between">
                  <HeaderLogoLink onNavigate={() => setOpen(false)} />
                  <button
                    type="button"
                    className="inline-flex size-11 items-center justify-center rounded-lg text-white/80 hover:bg-white/5 hover:text-white"
                    aria-label="Close menu"
                    onClick={() => setOpen(false)}
                  >
                    <X className="size-6" aria-hidden="true" />
                  </button>
                </div>
                <div className="flex flex-col gap-1">
                  {items.map((item) => {
                    const active =
                      pathname === item.href || pathname.startsWith(item.href)
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className="flex min-h-12 items-center rounded-xl px-4 text-[18px] font-medium text-white/85 transition-colors hover:bg-white/[0.06] hover:text-white aria-[current=page]:bg-[#2F6FED]/15 aria-[current=page]:text-[#7EA6FF]"
                        onClick={() => setOpen(false)}
                      >
                        {item.label}
                      </Link>
                    )
                  })}
                </div>
                <div className="mt-auto flex items-center gap-2 border-t border-white/10 pt-6">
                  <a
                    href={site.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label="GitHub"
                    className="inline-flex size-11 items-center justify-center rounded-lg bg-[#2F6FED] text-white hover:bg-[#235bd4]"
                  >
                    <GithubIcon className="size-[18px]" />
                  </a>
                  <a
                    href="/rss.xml"
                    aria-label="Subscribe via RSS"
                    className="inline-flex size-11 items-center justify-center rounded-lg bg-[#2F6FED] text-white hover:bg-[#235bd4]"
                  >
                    <Rss className="size-[18px]" aria-hidden="true" />
                  </a>
                  <a
                    href={ctaHref}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="ml-auto inline-flex h-11 items-center rounded-[10px] bg-[#2F6FED] px-4 text-[15px] font-semibold text-white hover:bg-[#235bd4]"
                  >
                    {ctaLabel}
                  </a>
                </div>
              </nav>
            </div>,
            document.body
          )
        : null}
    </>
  )
}

export function SiteHeader() {
  return (
    <Container as="header" className="flex h-[76px] items-center justify-between gap-2 sm:gap-4">
      <HeaderLogoLink />
      <HeaderNavGroup />
    </Container>
  )
}
