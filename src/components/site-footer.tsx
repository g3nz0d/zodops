import { Rss } from "lucide-react"

import { Container } from "@/components/container"
import { GithubIcon } from "@/components/github-icon"
import { LinkedinIcon } from "@/components/linkedin-icon"
import { site } from "@/lib/site"

const iconButtonClassName =
  "inline-flex size-11 items-center justify-center rounded-[12px] bg-brand text-white transition-colors hover:bg-[#235bd4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"

export function SiteFooter() {
  return (
    <footer className="border-t border-line-soft py-10">
      <Container className="flex items-center justify-center gap-3">
        <a
          href={site.linkedin}
          target="_blank"
          rel="noreferrer noopener"
          aria-label="LinkedIn"
          className={iconButtonClassName}
        >
          <LinkedinIcon className="size-5" />
        </a>
        <a
          href={site.github}
          target="_blank"
          rel="noreferrer noopener"
          aria-label="GitHub"
          className={iconButtonClassName}
        >
          <GithubIcon className="size-5" />
        </a>
        <a
          href="/rss.xml"
          aria-label="Subscribe via RSS"
          className={iconButtonClassName}
        >
          <Rss className="size-5" aria-hidden="true" />
        </a>
      </Container>
    </footer>
  )
}
