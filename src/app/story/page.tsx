"use client"

import React, { useState, useMemo } from "react"
import Link from "next/link"
import { BookOpen, ArrowLeft, Clock, ChevronDown, Library, Feather } from "lucide-react"
import {
  ALL_STORIES,
  CHAPTERS,
  EDUTEXT_DOCUMENTS,
  getStoriesByChapter,
  getStoryTitle,
} from "@/domains/stories/stories.meta"
import { type Lang, tl } from "@/lib/lang"
import { useLang } from "@/lib/use-lang"

/* ─── Roman numerals ─── */
function toRoman(n: number): string {
  const map: [number, string][] = [
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"],
  ]
  let result = ""
  for (const [value, numeral] of map) {
    while (n >= value) {
      result += numeral
      n -= value
    }
  }
  return result
}

/* ─── Story Card ─── */
function StoryCard({ story, lang }: { story: (typeof ALL_STORIES)[0]; lang: Lang }) {
  return (
    <Link
      href={`/story/${story.slug}`}
      className="group flex flex-col items-start gap-3 rounded-xl border border-edu-border bg-edu-card p-5 hover:border-edu-accent/60 hover:bg-edu-surface focus-visible:outline-2 focus-visible:outline-edu-accent"
    >
      <h3 className="text-base font-medium leading-snug text-edu-text group-hover:text-edu-accent">
        {getStoryTitle(story, lang)}
      </h3>
      {story.era && (
        <span className="inline-flex items-center gap-2 text-sm text-edu-text-dim">
          <Clock aria-hidden="true" className="size-3.5" />
          {story.era}
        </span>
      )}
      <span className="mt-auto text-sm text-edu-accent" aria-hidden="true">
        {tl("読む", "Read", lang)} →
      </span>
    </Link>
  )
}

/* ─── Chapter Section ─── */
function ChapterSection({
  chapter,
  stories,
  lang,
  sectionRef,
}: {
  chapter: (typeof CHAPTERS)[0]
  stories: (typeof ALL_STORIES)[0][]
  lang: Lang
  sectionRef: React.RefObject<HTMLElement | null>
}) {
  const [isOpen, setIsOpen] = useState(true)

  return (
    <section ref={sectionRef} id={`chapter-${chapter.id}`} className="mb-16 scroll-mt-20">
      {/* Chapter Header */}
      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        aria-controls={`chapter-${chapter.id}-stories`}
        className="w-full text-left rounded-2xl p-6 sm:p-8 mb-6 transition-all duration-500 hover:bg-edu-surface group cursor-pointer border border-edu-border bg-edu-card"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-4 mb-3">
              <span
                className={`text-4xl sm:text-5xl font-extralight bg-gradient-to-br ${chapter.color} bg-clip-text text-transparent leading-none`}
              >
                {toRoman(chapter.id)}
              </span>
              <div>
                <h2 className={`text-base sm:text-lg font-light text-edu-text`}>
                  {tl(chapter.titleJa, chapter.titleEn, lang)}
                </h2>
                <p className="text-[10px] text-edu-text-dim tracking-[0.2em] uppercase">
                  {tl(chapter.titleEn, chapter.titleJa, lang)}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 mt-3 mb-3">
              <span className="inline-flex items-center text-[10px] px-2.5 py-0.5 rounded-full border border-edu-border bg-edu-surface text-edu-text-dim">
                {chapter.era}
              </span>
              <span className="text-[10px] text-edu-text-dim tracking-wider">
                {stories.length} {tl("作品", "stories", lang)}
              </span>
            </div>
            <p className="text-xs text-edu-text-dim leading-relaxed max-w-2xl font-light">
              {tl(chapter.description, chapter.descriptionEn, lang)}
            </p>
          </div>
          <div
            className={`shrink-0 w-8 h-8 rounded-full bg-edu-surface border border-edu-border flex items-center justify-center transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
          >
            <ChevronDown className="w-4 h-4 text-edu-text-dim" />
          </div>
        </div>
      </button>

      <div id={`chapter-${chapter.id}-stories`} hidden={!isOpen}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {stories.map((story) => (
            <StoryCard key={story.slug} story={story} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Pre-compute stats ─── */
const uniqueCharacters = new Set<string>()
for (const s of ALL_STORIES) {
  for (const e of s.relatedEntries) {
    uniqueCharacters.add(e)
  }
}

const chapterData = CHAPTERS.map((ch) => ({
  chapter: ch,
  stories: getStoriesByChapter(ch.id),
})).filter((d) => d.stories.length > 0)

/* ─── Main Page ─── */
export default function StoryArchivePage() {
  const { lang } = useLang()

  /* Refs for chapter scroll-jump */
  const chapterRefs = useMemo(() => {
    const refs: Record<number, React.RefObject<HTMLElement | null>> = {}
    for (const { chapter } of chapterData) {
      refs[chapter.id] = React.createRef<HTMLElement>()
    }
    return refs
  }, [])

  function scrollToChapter(id: number) {
    chapterRefs[id]?.current?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div className="min-h-screen bg-edu-bg">
      <div className="pt-10 pb-16 px-4 sm:px-6 sm:pt-16 sm:pb-20">
        <div className="max-w-5xl mx-auto">
          {/* Hero */}
          <div className="text-center mb-10 sm:mb-16">
            <div className="w-16 sm:w-20 h-px mx-auto bg-gradient-to-r from-transparent via-edu-border to-transparent mb-6 sm:mb-10" />
            <div className="flex items-center justify-center gap-3 mb-5">
              <Feather className="w-6 h-6 text-edu-text-dim" />
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extralight text-edu-text mb-4 sm:mb-5 tracking-wider">
              {tl("物語と原典資料", "Stories and source texts", lang)}
            </h1>
            <p className="text-sm text-edu-text-dim max-w-lg mx-auto leading-relaxed font-light">
              Eternal Dominion Universe — <br className="sm:hidden" />
              {tl(
                "黎明編から新世界編までの連作と、E16の歴史・世界設定を読む。",
                "Read the five story arcs alongside the history and lore of E16.",
                lang
              )}
            </p>

            {/* Stats */}
            <div className="flex justify-center gap-6 sm:gap-8 mt-6 sm:mt-8">
              <div className="flex flex-col items-center">
                <span className="text-xl font-extralight text-edu-text tabular-nums">
                  {CHAPTERS.length}
                </span>
                <span className="text-[9px] text-edu-text-dim uppercase tracking-[0.2em] mt-1">
                  {tl("章", "Chapters", lang)}
                </span>
              </div>
              <div className="w-px h-8 bg-edu-border" />
              <div className="flex flex-col items-center">
                <span className="text-xl font-extralight text-edu-text tabular-nums">
                  {ALL_STORIES.length}
                </span>
                <span className="text-[9px] text-edu-text-dim uppercase tracking-[0.2em] mt-1">
                  {tl("作品", "Stories", lang)}
                </span>
              </div>
              <div className="w-px h-8 bg-edu-border" />
              <div className="flex flex-col items-center">
                <span className="text-xl font-extralight text-edu-text tabular-nums">
                  {uniqueCharacters.size}
                </span>
                <span className="text-[9px] text-edu-text-dim uppercase tracking-[0.2em] mt-1">
                  {tl("キャラ", "Characters", lang)}
                </span>
              </div>
            </div>

            <div className="w-16 sm:w-20 h-px mx-auto bg-gradient-to-r from-transparent via-edu-border to-transparent mt-6 sm:mt-10" />
          </div>

          <section id="edutext" className="mb-14 scroll-mt-24" aria-labelledby="edutext-heading">
            <h2 id="edutext-heading" className="mb-5 text-2xl font-semibold text-edu-text">
              {tl("EDU Text 原典資料", "EDU Text library", lang)}
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {EDUTEXT_DOCUMENTS.map((document) => (
                <li key={document.slug}>
                  <Link
                    href={`/story/${document.slug}`}
                    className="block h-full rounded-xl border border-edu-border bg-edu-card p-5 hover:border-edu-accent/60 focus-visible:outline-2 focus-visible:outline-edu-accent"
                  >
                    <h3 className="text-base font-medium text-edu-text">
                      {tl(document.ja, document.en, lang)}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-edu-text-dim">
                      {tl(document.descriptionJa, document.descriptionEn, lang)}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* ─── Chapter Quick Navigation ─── */}
          <div className="mb-10 sm:mb-16">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-px flex-1 bg-edu-border" />
              <span className="text-[9px] text-edu-text-dim uppercase tracking-[0.25em] font-medium">
                {tl("章一覧", "Chapter Index", lang)}
              </span>
              <div className="h-px flex-1 bg-edu-border" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {chapterData.map(({ chapter, stories }) => {
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => scrollToChapter(chapter.id)}
                    className="text-left p-5 rounded-xl border border-edu-border bg-edu-card hover:bg-edu-surface transition-all duration-300 group"
                  >
                    <span
                      className={`text-3xl font-extralight bg-gradient-to-br ${chapter.color} bg-clip-text text-transparent leading-none block mb-2.5`}
                    >
                      {toRoman(chapter.id)}
                    </span>
                    <p className="text-xs font-light text-edu-text leading-tight mb-1.5">
                      {tl(chapter.titleJa, chapter.titleEn, lang)}
                    </p>
                    <p className="text-[10px] text-edu-text-dim font-light">{chapter.era}</p>
                    <p className="text-[10px] mt-2 text-edu-text-dim tabular-nums">
                      {stories.length} {tl("作品", "stories", lang)}
                    </p>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Chapter Sections */}
          {chapterData.map((data) => (
            <ChapterSection
              key={data.chapter.id}
              chapter={data.chapter}
              stories={data.stories}
              lang={lang}
              sectionRef={chapterRefs[data.chapter.id]!}
            />
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="relative border-t border-edu-border py-10 px-6">
        <div className="max-w-5xl mx-auto text-center space-y-3">
          <div className="w-12 h-px mx-auto bg-gradient-to-r from-transparent via-edu-border to-transparent" />
          <p className="text-[10px] text-edu-text-dim tracking-[0.15em] uppercase">
            EDU Stories — Eternal Dominion Universe
          </p>
          <Link
            href="/wiki"
            className="inline-flex items-center gap-1.5 text-[10px] text-edu-text-dim hover:text-edu-accent transition-colors tracking-wider uppercase"
          >
            <ArrowLeft className="w-2.5 h-2.5" />
            {tl("EDU 百科事典に戻る", "Back to EDU Encyclopedia", lang)}
          </Link>
        </div>
      </footer>
    </div>
  )
}
