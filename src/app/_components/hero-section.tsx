"use client"

import Link from "next/link"
import { ArrowRight, ChevronRight } from "lucide-react"
import { EDUTEXT_DOCUMENTS } from "@/domains/stories/stories.meta"
import { tl } from "@/lib/lang"
import { useLang } from "@/lib/use-lang"

const quickLinks = [
  { href: "/timeline", ja: "年表", en: "Timeline" },
  { href: "/card-game/select", ja: "PvEバトル", en: "PvE battles" },
  { href: "/finance", ja: "E16マーケット", en: "E16 Market" },
  { href: "/ranking", ja: "世界長者番付", en: "Wealth ranking" },
]

export function HeroSection() {
  const { lang } = useLang()

  return (
    <>
      <section className="edu-home-hero pt-16 pb-12 sm:pt-24 sm:pb-16 lg:pt-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <h1 className="max-w-[12ch] text-[clamp(2.7rem,6.8vw,5.75rem)] leading-[0.99] font-semibold tracking-[-0.055em] text-edu-text">
            Eternal Dominion Universe
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-edu-text-dim sm:text-lg sm:leading-8">
            {tl(
              "E16連星系を舞台にしたSFユニバース。登場人物の物語から読み始め、年表や原典資料でその時代をたどれます。",
              "An original science-fiction universe set in the E16 binary system. Start with a character’s story, then trace its era through the timeline and source texts.",
              lang
            )}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/story"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-edu-accent px-5 py-2.5 text-sm font-semibold text-edu-bg transition-colors hover:bg-edu-text"
            >
              {tl("物語を読む", "Read the stories", lang)}
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href="/wiki"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-edu-border-bright bg-edu-bg/30 px-5 py-2.5 text-sm font-medium text-edu-text transition-colors hover:border-edu-accent hover:bg-edu-surface"
            >
              {tl("百科事典を開く", "Explore the Wiki", lang)}
            </Link>
          </div>
        </div>
      </section>

      <section
        className="mx-auto max-w-6xl px-4 pt-4 pb-10 sm:px-8 sm:pb-14"
        aria-labelledby="latest-edutext"
      >
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-5 gap-y-2">
          <h2
            id="latest-edutext"
            className="text-2xl font-semibold tracking-tight text-edu-text sm:text-3xl"
          >
            {tl("EDU Textの新着資料", "New from EDU Text", lang)}
          </h2>
          <Link href="/story#edutext" className="edu-link inline-flex items-center gap-1 text-sm">
            {tl("原典資料をすべて見る", "View all source texts", lang)}
            <ChevronRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <ul className="divide-y divide-edu-border border-y border-edu-border">
          {EDUTEXT_DOCUMENTS.slice(0, 4).map((document) => (
            <li key={document.slug}>
              <Link
                href={`/story/${document.slug}`}
                className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-lg px-1 py-3.5 transition-colors hover:bg-edu-surface sm:gap-x-7 md:grid-cols-[minmax(12rem,1fr)_minmax(0,1.6fr)_auto]"
              >
                <span className="self-end font-medium text-edu-text group-hover:text-edu-accent md:self-auto">
                  {tl(document.ja, document.en, lang)}
                </span>
                <span className="col-start-1 row-start-2 text-sm leading-relaxed text-edu-muted md:col-start-2 md:row-start-1">
                  {tl(document.descriptionJa, document.descriptionEn, lang)}
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="col-start-2 row-span-2 row-start-1 size-4 shrink-0 text-edu-accent md:col-start-3 md:row-span-1"
                />
              </Link>
            </li>
          ))}
        </ul>
        <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
          {quickLinks.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="edu-link inline-flex items-center gap-1 text-sm">
                {tl(item.ja, item.en, lang)}
                <ChevronRight className="size-3.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
