"use client"

import type { ReactNode } from "react"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { tl } from "@/lib/lang"
import { useLang } from "@/lib/use-lang"

export function PageHeader({
  icon,
  title,
  subtitle,
  wikiHref,
  extra,
}: {
  icon: ReactNode
  title: ReactNode
  subtitle?: ReactNode
  wikiHref?: string
  extra?: ReactNode
}) {
  const { lang } = useLang()
  return (
    <header className="px-4 pt-8 pb-6 sm:px-8 sm:pt-12 sm:pb-8">
      <div className="mx-auto max-w-4xl border-b border-edu-border pb-6 sm:pb-8">
        <Link href="/" className="edu-link mb-5 inline-flex items-center gap-1 text-sm">
          <ChevronLeft aria-hidden="true" className="size-4" />
          {tl("トップ", "Home", lang)}
        </Link>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 flex-1 basis-60">
            <div className="flex items-start gap-3">
              <span
                className="mt-1.5 hidden shrink-0 text-edu-muted sm:inline-flex"
                aria-hidden="true"
              >
                {icon}
              </span>
              <h1 className="text-3xl leading-tight font-semibold tracking-tight break-words text-edu-text sm:text-5xl">
                {title}
              </h1>
            </div>
            {subtitle && (
              <p className="mt-3 max-w-2xl text-base leading-7 text-edu-text-dim">{subtitle}</p>
            )}
            {wikiHref && (
              <Link
                href={wikiHref}
                className="edu-link mt-3 inline-flex items-center gap-1 text-sm"
              >
                {tl("Wikiで詳しく", "Read more on the Wiki", lang)}
                <ChevronRight aria-hidden="true" className="size-4" />
              </Link>
            )}
          </div>
          {extra && <div className="max-w-full shrink-0">{extra}</div>}
        </div>
      </div>
    </header>
  )
}
