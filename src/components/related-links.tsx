import Link from "next/link"

export function RelatedLinks({
  links,
}: {
  links: { href: string; label: string; note: string }[]
}) {
  return (
    <ul className="mt-12 space-y-2.5 border-t border-line pt-8 text-[16px] leading-[1.7] text-prose">
      {links.map((link) => (
        <li key={link.href} className="prose-lines list-none">
          <Link
            href={link.href}
            className="font-medium text-brand hover:underline"
          >
            {link.label}
          </Link>
          {": "}
          {link.note}
        </li>
      ))}
    </ul>
  )
}
