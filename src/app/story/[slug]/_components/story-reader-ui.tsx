"use client"

import React, { useMemo } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowRight,
  Users,
  Clock,
  ChevronLeft,
  ChevronRight,
  Library,
  Feather,
} from "lucide-react"
import {
  type StoryMeta,
  type ChapterMeta,
  type EduTextDocument,
  getStoryTitle,
} from "@/domains/stories/stories.meta"
import {
  getProfilesForEntry,
  genderLabel,
  formatMonthDay,
  type CanonCharacterProfile,
} from "@/domains/stories/characters-canon.data"
import { CharacterPortrait } from "@/app/wiki/_components/character-portrait"
import type { Portrait } from "@/app/wiki/_components/portrait-design"
import { type Lang, tl } from "@/lib/lang"
import { useLang } from "@/lib/use-lang"
import ReadingProgress from "./reading-progress"
import { toRoman, isSceneBreak, isChapterHeading } from "../_lib/parser"
import { RelatedStoriesSection } from "./related-stories"

/* ─── Character profile line: gender · birthday (正典人物台帳より) ─── */
function formatProfileLine(profiles: CanonCharacterProfile[], lang: Lang): string | null {
  if (profiles.length === 0) return null
  if (profiles.length > 1) {
    const genders = [...new Set(profiles.map((p) => p.gender))]
    return genders.map((g) => genderLabel(g, lang)).join("・") + ` ×${profiles.length}`
  }
  const p = profiles[0]!
  const parts = [genderLabel(p.gender, lang)]
  if (p.monthDay) {
    parts.push(formatMonthDay(p.monthDay, lang))
    if (p.birthEra) parts.push(lang === "ja" ? `${p.birthEra}生` : `b. ${p.birthEra}`)
  } else {
    parts.push(
      p.kind === "commemoration"
        ? tl("記念日", "Commemoration", lang)
        : tl("誕生日未設定", "No birthday", lang)
    )
  }
  return parts.join(" · ")
}

/* ─── Props ─── */
export type StoryReaderUIProps = {
  story: StoryMeta
  paragraphsJa: string[]
  paragraphsEn: string[]
  guide: readonly [string, string] | undefined
  chapter: ChapterMeta | undefined
  chapterStories: StoryMeta[]
  storyIndex: number
  prev: StoryMeta | null
  next: StoryMeta | null
  relatedEntries: Array<{ id: string; name: string; portrait?: Portrait }>
}

/* ─── Main Client Component ─── */
export function StoryReaderUI({
  story,
  paragraphsJa,
  paragraphsEn,
  guide,
  chapter,
  chapterStories,
  storyIndex,
  prev,
  next,
  relatedEntries,
}: StoryReaderUIProps) {
  const { lang } = useLang()

  const paragraphs = lang === "ja" ? paragraphsJa : paragraphsEn

  /* Detect section breaks for chapter-like structure */
  const sections = useMemo(() => {
    const result: Array<{
      type: "heading" | "scene" | "paragraph"
      content: string
      index: number
    }> = []
    for (const [i, p] of paragraphs.entries()) {
      if (isSceneBreak(p) && /^[═─━=*#＊\s]+$/u.test(p)) {
        result.push({ type: "scene", content: p, index: i })
      } else if (/^#{1,6}\s|^\*\*.+\*\*$/u.test(p.trim())) {
        result.push({
          type: "heading",
          content: p.trim().replace(/^#{1,6}\s+|^\*\*|\*\*$/gu, ""),
          index: i,
        })
      } else if (isChapterHeading(p) && i > 0 && isSceneBreak(paragraphs[i - 1]!)) {
        result.push({ type: "heading", content: p, index: i })
      } else {
        result.push({ type: "paragraph", content: p, index: i })
      }
    }
    return result
  }, [paragraphs])

  const chapterLabel = chapter
    ? tl(
        `第${toRoman(chapter.id)}章 ${chapter.titleJa}`,
        `Chapter ${toRoman(chapter.id)} · ${chapter.titleEn}`,
        lang
      )
    : ""

  return (
    <div className="min-h-screen bg-edu-bg">
      <ReadingProgress />

      {/* Top Nav */}
      <nav
        aria-label={tl("作品内ナビゲーション", "Story navigation", lang)}
        className="bg-edu-bg border-b border-edu-border"
      >
        <div className="max-w-[680px] mx-auto px-6">
          <div className="flex items-center justify-between h-14 gap-3">
            {/* Left: breadcrumb */}
            <div className="flex items-center gap-3 min-w-0 flex-1">
              <Link
                href="/story"
                aria-label={tl("物語一覧", "Story archive", lang)}
                className="flex items-center gap-2 text-edu-text-dim hover:text-edu-text transition-colors shrink-0"
              >
                <ArrowLeft className="w-4 h-4" />
                <span className="text-xs hidden sm:inline">
                  {tl("物語一覧", "Story archive", lang)}
                </span>
              </Link>
              <span className="text-white/10">/</span>
              <div className="flex items-center gap-1.5 min-w-0">
                {chapter && (
                  <span className="text-[10px] text-edu-text-dim shrink-0">
                    {toRoman(chapter.id)}
                  </span>
                )}
                <span className="text-[11px] text-edu-text-dim truncate">
                  {chapter ? tl(chapter.titleJa, chapter.titleEn, lang) : ""}
                </span>
              </div>
            </div>

            {/* Right: lang toggle + prev/next */}
            <div className="flex items-center gap-2 shrink-0">
              {prev && (
                <Link
                  href={`/story/${prev.slug}`}
                  className="w-7 h-7 rounded-full bg-white/5 border border-white/8 flex items-center justify-center text-edu-text-dim hover:text-white/60 hover:border-white/15 transition-all duration-300"
                  title={prev.title}
                >
                  <ChevronLeft className="w-3 h-3" />
                </Link>
              )}
              {next && (
                <Link
                  href={`/story/${next.slug}`}
                  className="w-7 h-7 rounded-full bg-white/5 border border-white/8 flex items-center justify-center text-edu-text-dim hover:text-white/60 hover:border-white/15 transition-all duration-300"
                  title={next.title}
                >
                  <ChevronRight className="w-3 h-3" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      <div className="pt-10 sm:pt-14 pb-24 px-4 sm:px-6">
        <div className="max-w-[680px] mx-auto">
          {/* Chapter Indicator */}
          {chapter && (
            <div className="mb-8 flex flex-wrap items-center gap-3">
              <Link
                href="/story"
                className="inline-flex items-center gap-2 text-[10px] font-medium text-edu-text-dim bg-white/3 border border-white/6 rounded-full px-4 py-1.5 hover:text-white/50 hover:border-white/12 transition-all duration-300 tracking-wider uppercase"
              >
                <Library className="w-3 h-3" />
                {chapterLabel}
              </Link>
              <span className="text-[10px] text-edu-text-dim tabular-nums">
                {storyIndex + 1} / {chapterStories.length}
              </span>
            </div>
          )}

          {/* Story Header */}
          <header className="mb-10">
            {chapter && (
              <div
                className={`h-px w-12 mb-8 bg-gradient-to-r ${chapter.color} opacity-40 rounded-full`}
              />
            )}

            <h1 className="text-2xl sm:text-[28px] font-extralight text-white/90 mb-4 leading-[1.4] tracking-tight">
              {getStoryTitle(story, lang)}
            </h1>

            {story.era && (
              <div className="flex items-center gap-2 mb-6">
                <Clock className="w-3 h-3 text-edu-text-dim" />
                <span className="text-[11px] text-edu-text-dim tracking-wider">{story.era}</span>
              </div>
            )}

            {/* Related Characters (性別・誕生日は正典人物台帳より) */}
            <div>
              <p className="mb-2.5 text-[9px] font-medium uppercase tracking-[0.25em] text-edu-text-dim/70">
                {tl("登場人物", "Characters", lang)}
              </p>
              <div className="flex flex-wrap gap-2">
                {relatedEntries.map((entry) => {
                  const profileLine = formatProfileLine(getProfilesForEntry(entry.name), lang)
                  return (
                    <Link
                      key={entry.id}
                      href={`/wiki/${encodeURIComponent(entry.id)}`}
                      className="inline-flex items-center gap-2.5 px-3 py-1.5 text-[11px] font-medium rounded-full border border-white/6 bg-white/3 text-edu-text-dim hover:text-white/60 hover:border-white/12 transition-all duration-300"
                    >
                      <div className="w-6 h-6 rounded-full overflow-hidden border border-white/8 bg-white/5 flex items-center justify-center shrink-0">
                        {entry.portrait ? (
                          <CharacterPortrait
                            portrait={entry.portrait}
                            name=""
                            size={24}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <Users className="w-2.5 h-2.5 text-edu-text-dim" />
                        )}
                      </div>
                      <span className="flex flex-col items-start leading-tight">
                        <span>{entry.name}</span>
                        {profileLine && (
                          <span className="text-[9px] font-normal tracking-wide text-edu-text-dim/70 tabular-nums">
                            {profileLine}
                          </span>
                        )}
                      </span>
                    </Link>
                  )
                })}
              </div>
            </div>

            {/* Decorative divider */}
            <div className="mt-10 flex items-center gap-4">
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
              <Feather className="w-3 h-3 text-white/10" />
              <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
            </div>
          </header>

          {/* Story Body */}
          <article className="novel-prose">
            {paragraphs.length === 0 ? (
              <section className="rounded-xl border border-edu-border bg-edu-surface p-5 sm:p-7">
                <h2 className="text-xl font-medium text-edu-text">
                  {tl("作品ガイド", "Story guide", lang)}
                </h2>
                {guide && (
                  <p className="mt-4 text-base leading-8 text-edu-text">
                    {tl(guide[0], guide[1], lang)}
                  </p>
                )}
                <p className="mt-5 text-sm leading-6 text-edu-text-dim">
                  {tl(
                    "本文は準備が整い次第、この場に掲載されます。",
                    "The full text will appear here once it is ready.",
                    lang
                  )}
                </p>
              </section>
            ) : (
              sections.map((section) => {
                if (section.type === "scene") {
                  return (
                    <div key={section.index} className="flex items-center justify-center py-10">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-px bg-gradient-to-r from-transparent to-white/10" />
                        <div className="w-1 h-1 rounded-full bg-white/15" />
                        <div className="w-24 h-px bg-white/10" />
                        <div className="w-1 h-1 rounded-full bg-white/15" />
                        <div className="w-16 h-px bg-gradient-to-l from-transparent to-white/10" />
                      </div>
                    </div>
                  )
                }
                if (section.type === "heading") {
                  return (
                    <h2
                      key={section.index}
                      className="text-base sm:text-lg font-extralight text-white/70 mt-12 mb-6 tracking-wide text-center"
                    >
                      {section.content.trim()}
                    </h2>
                  )
                }
                return (
                  <p key={section.index} className="novel-paragraph">
                    {section.content.trim()}
                  </p>
                )
              })
            )}
          </article>

          {/* Story footer divider */}
          <div className="mt-16 flex items-center gap-4">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
            <Feather className="w-3 h-3 text-white/10" />
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
          </div>

          {/* Related Stories */}
          <RelatedStoriesSection
            currentSlug={story.slug}
            entryIds={story.relatedEntries}
            lang={lang}
          />

          {/* Chapter Navigation */}
          <div className="mt-16 pt-10 border-t border-white/8">
            <div className="flex items-center justify-between gap-4">
              {prev ? (
                <Link
                  href={`/story/${prev.slug}`}
                  className="flex-1 group p-5 rounded-xl border border-white/5 bg-white/2 hover:bg-white/4 hover:border-white/10 transition-all duration-300"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <ArrowLeft className="w-3 h-3 text-edu-text-dim group-hover:text-white/50 transition-colors" />
                    <span className="text-[10px] text-edu-text-dim uppercase tracking-[0.15em]">
                      {tl("前の作品", "Previous", lang)}
                    </span>
                  </div>
                  <p className="text-xs font-light text-white/50 group-hover:text-white/70 transition-colors line-clamp-2 leading-relaxed">
                    {getStoryTitle(prev, lang)}
                  </p>
                </Link>
              ) : (
                <div className="flex-1" />
              )}

              {next ? (
                <Link
                  href={`/story/${next.slug}`}
                  className="flex-1 group p-5 rounded-xl border border-white/5 bg-white/2 hover:bg-white/4 hover:border-white/10 transition-all duration-300 text-right"
                >
                  <div className="flex items-center justify-end gap-2 mb-2">
                    <span className="text-[10px] text-edu-text-dim uppercase tracking-[0.15em]">
                      {tl("次の作品", "Next", lang)}
                    </span>
                    <ArrowRight className="w-3 h-3 text-edu-text-dim group-hover:text-white/50 transition-colors" />
                  </div>
                  <p className="text-xs font-light text-white/50 group-hover:text-white/70 transition-colors line-clamp-2 leading-relaxed">
                    {getStoryTitle(next, lang)}
                  </p>
                </Link>
              ) : (
                <div className="flex-1" />
              )}
            </div>
          </div>

          {/* Back links */}
          <div className="mt-12 text-center">
            <Link
              href="/story"
              className="inline-flex items-center gap-2 text-[11px] text-edu-text-dim hover:text-edu-text-dim transition-colors tracking-wider uppercase"
            >
              <ArrowLeft className="w-3 h-3" />
              {tl("Story Archive に戻る", "Back to Story Archive", lang)}
            </Link>
            {relatedEntries.length > 0 && (
              <>
                <span className="text-white/8 mx-3">|</span>
                <Link
                  href={`/wiki/${encodeURIComponent(relatedEntries[0]!.id)}`}
                  className="inline-flex items-center gap-1.5 text-[11px] text-edu-text-dim hover:text-white/35 transition-colors"
                >
                  {tl(
                    `「${relatedEntries[0]!.name}」のWiki`,
                    `${relatedEntries[0]!.name} Wiki`,
                    lang
                  )}
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative border-t border-white/5 py-10 px-6">
        <div className="max-w-[680px] mx-auto text-center space-y-3">
          <div className="w-12 h-px mx-auto bg-gradient-to-r from-transparent via-white/8 to-transparent" />
          <p className="text-[10px] text-edu-text-dim tracking-[0.15em] uppercase">
            EDU Stories — Eternal Dominion Universe
          </p>
          <Link
            href="/story"
            className="inline-flex items-center gap-1.5 text-[10px] text-edu-text-dim hover:text-edu-text-dim transition-colors tracking-wider uppercase"
          >
            <ArrowLeft className="w-2.5 h-2.5" />
            {tl("Story Archive に戻る", "Back to Story Archive", lang)}
          </Link>
        </div>
      </footer>
    </div>
  )
}

export function ReferenceReader({
  document,
  text,
}: {
  document: EduTextDocument
  text: Readonly<Record<Lang, string>>
}) {
  const { lang } = useLang()
  const sections = text[lang].trim().split(/\r?\n\s*\r?\n/u)

  return (
    <article className="mx-auto max-w-4xl px-4 pt-8 pb-20 sm:px-8">
      <Link
        href="/story#edutext"
        className="inline-flex items-center gap-2 text-sm text-edu-accent hover:underline"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        {tl("原典資料一覧", "EDU Text library", lang)}
      </Link>
      <header className="mt-8 mb-8 border-b border-edu-border pb-6">
        {document.era && <p className="mb-2 text-sm text-edu-accent">{document.era}</p>}
        <h1 className="text-3xl font-semibold leading-tight text-edu-text sm:text-5xl">
          {tl(document.ja, document.en, lang)}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-edu-text-dim">
          {tl(document.descriptionJa, document.descriptionEn, lang)}
        </p>
      </header>
      <div className="space-y-6 text-base leading-8 text-edu-text">
        {sections.map((section, index) => {
          const lines = section.split(/\r?\n/u).filter((line) => !/^[═─━=\s]+$/u.test(line))
          if (lines.length === 0) return null
          const hasTable = lines.some((line) => (line.match(/[|│]/gu)?.length ?? 0) >= 2)
          return hasTable ? (
            <pre
              key={index}
              tabIndex={0}
              className="max-w-full overflow-x-auto rounded-lg border border-edu-border bg-edu-surface p-4 text-sm leading-7"
            >
              {lines.join("\n")}
            </pre>
          ) : (
            <p key={index} className="whitespace-pre-line wrap-break-word">
              {lines.join("\n")}
            </p>
          )
        })}
      </div>
    </article>
  )
}
