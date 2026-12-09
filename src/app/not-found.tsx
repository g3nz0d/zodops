import Link from "next/link"

import { PageHeaderBand } from "@/components/header-band"

export default function NotFound() {
  return (
    <>
      <PageHeaderBand
        label="404"
        title="That page is not in the repo."
        subline={"It may have moved, or it never shipped.\nThe articles index is the safest next hop."}
      >
        <div className="mt-8">
          <Link
            href="/articles/"
            className="inline-flex items-center rounded-[11px] bg-brand px-6 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#235bd4]"
          >
            View articles →
          </Link>
        </div>
      </PageHeaderBand>
    </>
  )
}
