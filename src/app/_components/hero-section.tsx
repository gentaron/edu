"use client"

import Link from "next/link"
import { ArrowRight, BookOpen, Library, ScrollText, Swords, TrendingUp, Trophy } from "lucide-react"
import { EDUTEXT_DOCUMENTS } from "@/domains/stories/stories.meta"
import { tl } from "@/lib/lang"
import { useLang } from "@/lib/use-lang"

export function HeroSection() {
  const { lang } = useLang()

  return (
    <section className="border-b border-edu-border bg-linear-to-br from-edu-bg via-edu-surface to-edu-bg px-4 py-10 sm:px-8 sm:py-16">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16">
        <div className="min-w-0">
          <p className="mb-4 text-sm font-medium tracking-wider text-edu-accent">
            {tl("E16連星系 · E528", "E16 Binary System · E528", lang)}
          </p>
          <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight text-edu-text sm:text-6xl">
            Eternal Dominion Universe
          </h1>
          <p className="mt-5 max-w-md text-base leading-8 text-edu-text-dim sm:text-lg">
            {tl(
              "E16連星系を舞台にしたSFユニバース。登場人物の物語から読み始め、年表や原典資料でその時代をたどれます。",
              "An original science-fiction universe set in the E16 binary system. Start with a character’s story, then trace its era through the timeline and source texts.",
              lang
            )}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/story"
              className="inline-flex items-center gap-2 rounded-lg bg-edu-accent px-4 py-3 text-sm font-semibold text-edu-bg hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-edu-accent"
            >
              <BookOpen aria-hidden="true" className="size-4" />
              {tl("物語を読む", "Read the stories", lang)}
            </Link>
            <Link
              href="/wiki"
              className="inline-flex items-center gap-2 rounded-lg border border-edu-border-bright bg-edu-bg/40 px-4 py-3 text-sm font-medium text-edu-text hover:border-edu-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-edu-accent"
            >
              <Library aria-hidden="true" className="size-4" />
              {tl("百科事典を開く", "Open the encyclopedia", lang)}
            </Link>
          </div>
          <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-4 text-sm text-edu-text-dim">
            {[
              { href: "/timeline", Icon: ScrollText, ja: "年表", en: "Timeline" },
              { href: "/card-game/select", Icon: Swords, ja: "PvEバトル", en: "PvE battles" },
              { href: "/finance", Icon: TrendingUp, ja: "E16マーケット", en: "E16 Market" },
              { href: "/ranking", Icon: Trophy, ja: "世界長者番付", en: "Wealth ranking" },
            ].map(({ href, Icon, ja, en }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="inline-flex items-center gap-2 hover:text-edu-accent focus-visible:outline-2 focus-visible:outline-edu-accent"
                >
                  <Icon aria-hidden="true" className="size-4 shrink-0" />
                  {tl(ja, en, lang)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 rounded-2xl border border-edu-border bg-edu-card/70 p-4 sm:p-6">
          <h2 className="px-2 text-xl font-semibold text-edu-text">
            {tl("EDU Textの新着資料", "New from EDU Text", lang)}
          </h2>
          <ul className="mt-3 divide-y divide-edu-border">
            {EDUTEXT_DOCUMENTS.slice(0, 4).map((document) => (
              <li key={document.slug}>
                <Link
                  href={`/story/${document.slug}`}
                  className="group flex items-center gap-3 rounded-lg p-2 py-3 hover:bg-edu-surface focus-visible:outline-2 focus-visible:outline-edu-accent"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium text-edu-text group-hover:text-edu-accent">
                      {tl(document.ja, document.en, lang)}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-edu-text-dim">
                      {tl(document.descriptionJa, document.descriptionEn, lang)}
                    </span>
                  </span>
                  <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-edu-accent" />
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/story#edutext"
            className="mt-3 inline-flex px-2 text-sm font-semibold text-edu-accent hover:underline focus-visible:outline-2 focus-visible:outline-edu-accent"
          >
            {tl("原典資料をすべて見る", "View all source texts", lang)}
          </Link>
        </div>
      </div>
    </section>
  )
}
