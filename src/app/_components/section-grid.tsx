"use client"

import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { tl } from "@/lib/lang"
import { useLang } from "@/lib/use-lang"
import { SECTION_PAGES } from "./home-data"

export function SectionGrid() {
  const { lang } = useLang()

  return (
    <section
      id="sections"
      className="scroll-mt-16 py-11 sm:py-16"
      aria-labelledby="world-sections"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <h2
          id="world-sections"
          className="mb-6 text-2xl font-semibold tracking-tight text-edu-text sm:text-3xl"
        >
          {tl("世界を探索", "Explore the universe", lang)}
        </h2>
        <ul className="grid gap-x-8 border-t border-edu-border sm:grid-cols-2">
          {SECTION_PAGES.map((section) => (
            <li key={section.href} className="border-b border-edu-border">
              <Link
                href={section.href}
                className="group grid h-full grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-1 rounded-lg px-1 py-4 transition-colors hover:bg-edu-surface"
              >
                <span className="font-medium text-edu-accent group-hover:text-edu-text">
                  {tl(section.title, section.titleEn, lang)}
                </span>
                <ChevronRight
                  aria-hidden="true"
                  className="col-start-2 row-span-2 self-center size-4 text-edu-muted group-hover:text-edu-accent"
                />
                <span className="col-start-1 text-sm leading-relaxed text-edu-muted">
                  {tl(section.desc, section.descEn, lang)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
