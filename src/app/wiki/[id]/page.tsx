"use client"

import React, { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, User, Scroll, BookOpen, Crown, Sparkles } from "lucide-react"
import { ALL_ENTRIES } from "@/domains/wiki/wiki.data"
import { getStoriesForEntry } from "@/domains/stories/stories.meta"
import WikiDescription from "./_components/wiki-description"
import { CharacterLinks, CharacterStatePanel, useCharacterDetail } from "./_components/character-state"
import { CharacterPortrait } from "../_components/character-portrait"
import { RevealSection } from "@/platform/reveal-section"
import { PageHeader } from "@/platform/page-header"
import { type Lang, tl, tlCategory, tlTier, tlEntityType } from "@/lib/lang"
import { useLang } from "@/lib/use-lang"
import {
  birthdayKeyLabel,
  genderKeyLabel,
  profileFor,
  profileSourceLabel,
} from "@/domains/wiki/character-profile"

export default function WikiEntryPage() {
  const params = useParams<{ id: string }>()
  const decodedId = decodeURIComponent(params.id || "")
  const entry = ALL_ENTRIES.find((e) => e.id === decodedId)
  const { lang } = useLang()
  // Every character (hand-written entry or registry person such as C002) gets its current position.
  // One person = one page: registry IDs folded into a hand-written entry redirect to it.
  const detail = useCharacterDetail(!entry || entry.category === "キャラクター" ? decodedId : "")
  const router = useRouter()
  useEffect(() => {
    if (detail.kind === "redirect") router.replace("/wiki/" + encodeURIComponent(detail.to))
  }, [detail, router])

  const [aiRelatedIds, setAiRelatedIds] = useState<string[] | null>(null)
  const [aiLoading, setAiLoading] = useState(false)

  // Fetch AI-related entries on mount
  const fetchAiRelated = useCallback(async () => {
    if (!entry) return
    setAiLoading(true)
    try {
      const res = await fetch("/api/wiki/related", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entryId: entry.id, lang }),
      })
      if (res.ok) {
        const data = await res.json()
        setAiRelatedIds(data.related || [])
      }
    } catch {
      // Silently fail — fallback to category filter
    } finally {
      setAiLoading(false)
    }
  }, [entry?.id, lang])

  useEffect(() => {
    fetchAiRelated()
  }, [fetchAiRelated])

  if (!entry && (detail.kind === "loading" || detail.kind === "redirect" || detail.kind === "error")) {
    return <main className="min-h-screen bg-edu-bg px-4 pt-24"><CharacterStatePanel result={detail} lang={lang} /></main>
  }

  if (!entry && detail.kind === "ok" && detail.data.people[0]) {
    const m = detail.data.people[0]
    const p = m.person
    const en = lang === "en"
    // 性別・生年月日: canonical/ledger values, with registry-assigned fallbacks derived from the ID.
    const profile = m.profile ?? profileFor(p.id, p.identity, p.identityEn)
    const genderText = genderKeyLabel(profile.gender, lang)
    const genderNote = profile.gender !== "unknown" && profile.source !== "canon" ? `（${profileSourceLabel(profile.source, lang)}）` : ""
    const birthdayText = birthdayKeyLabel(profile, lang)
    const birthYear = profile.birthEra ? (en ? ` · b. ${profile.birthEra}` : ` · ${profile.birthEra}生`) : ""
    const facts = [
      [tl("性別", "Gender", lang), genderText + genderNote],
      [tl("生年月日", "Birthday", lang), birthdayText + birthYear],
      [tl("正式名", "Full name", lang), en ? p.formalEn : p.formal],
      [tl("愛称・呼び名", "Nickname", lang), en ? m.nicknameEn : m.nickname],
      [tl("居住・所属", "Region", lang), en ? p.regionEn : p.region],
      [tl("役割", "Role", lang), en ? p.roleEn : p.role],
      [tl("人物像", "Identity", lang), en ? p.identityEn : p.identity],
    ].filter(([, v]) => v)
    return (
      <div className="min-h-screen bg-edu-bg">
        <PageHeader icon={<User className="w-5 h-5" />} title={en ? p.nameEn || p.name : p.name} subtitle={en ? p.name : p.nameEn} wikiHref="/wiki" extra={undefined} />
        <main className="px-4 pb-16">
          <div className="max-w-3xl mx-auto">
            <div className="flex justify-center gap-2 mb-6 flex-wrap">
              <span className="wiki-badge">{tl("キャラクター", "Character", lang)}</span>
              <span className="wiki-badge">{p.id}</span>
            </div>
            {m.portrait && <div className="mb-6 flex justify-center"><CharacterPortrait key={p.id} portrait={m.portrait} name={p.name} size={256} className="h-40 w-40 sm:h-64 sm:w-64" /></div>}
            <CharacterStatePanel result={detail} lang={lang} />
            {facts.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {facts.map(([k, v]) => (
                  <div key={k} className="edu-card p-4">
                    <p className="text-[10px] text-edu-muted mb-1.5 uppercase tracking-widest">{k}</p>
                    <p className="text-sm text-edu-text">{v}</p>
                  </div>
                ))}
              </div>
            )}
            <CharacterLinks result={detail} lang={lang} />
            <p className="mb-6 text-[10px] text-edu-muted">{tl("姓名・愛称の出典", "Names from", lang)}: {tl("EDU Text 正典台帳", "EDU Text canon registry", lang)}</p>
            <Link href="/wiki?category=キャラクター" className="text-sm text-edu-muted hover:text-edu-accent inline-flex items-center gap-1">
              <ArrowLeft className="w-4 h-4" /> {tl("キャラクター一覧へ", "All characters", lang)}
            </Link>
          </div>
        </main>
      </div>
    )
  }

  if (!entry) {
    return (
      <div className="min-h-screen bg-edu-bg flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-light text-edu-text/80 mb-4">
            {tl("エントリが見つかりません", "Entry not found", lang)}
          </h1>
          <Link
            href="/wiki"
            className="text-sm text-edu-muted hover:text-edu-accent hover:underline inline-flex items-center gap-1 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> {tl("Wikiに戻る", "Back to Wiki", lang)}
          </Link>
        </div>
      </div>
    )
  }

  const portrait = detail.kind === "ok" ? detail.data.people[0]?.portrait : undefined

  const currentIndex = ALL_ENTRIES.findIndex((e) => e.id === decodedId)
  const prevEntry = currentIndex > 0 ? ALL_ENTRIES[currentIndex - 1] : null
  const nextEntry = currentIndex < ALL_ENTRIES.length - 1 ? ALL_ENTRIES[currentIndex + 1] : null

  // Use AI results if available, otherwise fall back to category-based filter
  const relatedEntries =
    aiRelatedIds && aiRelatedIds.length > 0
      ? (aiRelatedIds
          .map((id) => ALL_ENTRIES.find((e) => e.id === id))
          .filter(Boolean) as typeof ALL_ENTRIES)
      : aiLoading
        ? []
        : ALL_ENTRIES.filter((e) => e.category === entry.category && e.id !== entry.id).slice(0, 6)

  return (
    <div className="min-h-screen bg-edu-bg">
      <PageHeader
        icon={<BookOpen className="w-5 h-5" />}
        title={lang === "en" && entry.nameEn ? entry.nameEn : entry.name}
        subtitle={lang === "en" && entry.nameEn ? entry.name : entry.nameEn}
        wikiHref="/wiki"
        extra={undefined}
      />

      <main className="px-4 pb-16">
        <div className="max-w-3xl mx-auto">
          {/* Portrait */}
          {(portrait || entry.image) && (
            <RevealSection className="flex justify-center mb-8 sm:mb-10">
              <div className="wiki-portrait w-40 h-40 sm:w-64 sm:h-64 border border-edu-border">
                {portrait ? (
                  <CharacterPortrait
                    portrait={portrait}
                    name={entry.name}
                    size={256}
                    className="h-full w-full"
                  />
                ) : entry.image ? (
                  <Image
                    src={entry.image}
                    alt={entry.name}
                    width={256}
                    height={256}
                    sizes="(min-width: 640px) 256px, 160px"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                ) : null}
              </div>
            </RevealSection>
          )}

          {entry.category === "キャラクター" && <CharacterStatePanel result={detail} lang={lang} />}

          {/* Category badges */}
          <RevealSection className="text-center mb-8 sm:mb-10" delay={100}>
            <div className="flex justify-center gap-2 mb-5 flex-wrap">
              {entry.entityType && (
                <span className="wiki-badge">{tlEntityType(entry.entityType, lang)}</span>
              )}
              <span className="wiki-badge">
                {tlCategory(entry.subCategory || entry.category, lang)}
              </span>
              {entry.tier && <span className="wiki-badge">{tlTier(entry.tier, lang)}</span>}
              {entry.era && <span className="wiki-badge">{entry.era}</span>}
              {entry.category && (
                <span className="wiki-badge">{tlCategory(entry.category, lang)}</span>
              )}
            </div>
          </RevealSection>

          {/* Meta info */}
          {(entry.era || entry.affiliation) && (
            <RevealSection delay={200}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {entry.era && (
                  <div className="edu-card p-4">
                    <p className="text-[10px] text-edu-muted mb-1.5 uppercase tracking-widest">
                      {tl("時代", "Era", lang)}
                    </p>
                    <p className="text-sm text-edu-text">{entry.era}</p>
                  </div>
                )}
                {entry.affiliation && (
                  <div className="edu-card p-4">
                    <p className="text-[10px] text-edu-muted mb-1.5 uppercase tracking-widest">
                      {tl("所属", "Affiliation", lang)}
                    </p>
                    <p className="text-sm text-edu-text">{entry.affiliation}</p>
                  </div>
                )}
              </div>
            </RevealSection>
          )}

          {/* Leaders */}
          {entry.leaders && entry.leaders.length > 0 && (
            <RevealSection delay={250}>
              <div className="edu-card p-6 sm:p-8 mb-8">
                <h2 className="text-[11px] text-edu-muted mb-5 uppercase tracking-widest flex items-center gap-2">
                  <Crown className="w-3.5 h-3.5 text-edu-accent/60" />
                  {tl("歴代指導者", "Historical Leaders", lang)}
                </h2>
                <div className="space-y-2">
                  {entry.leaders.map((leader) => {
                    const leaderEntry = ALL_ENTRIES.find((e) => e.id === leader.id)
                    return (
                      <Link
                        key={leader.id}
                        href={`/wiki/${encodeURIComponent(leader.id)}`}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl border border-edu-border bg-edu-surface/50 hover:bg-edu-surface hover:border-edu-border-bright transition-all duration-300 group"
                      >
                        <div className="shrink-0 w-9 h-9 rounded-full overflow-hidden border border-edu-border bg-edu-bg flex items-center justify-center">
                          {leaderEntry?.image ? (
                            <Image
                              src={leaderEntry.image}
                              alt={leader.name}
                              width={36}
                              height={36}
                              sizes="36px"
                              loading="lazy"
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <User className="w-4 h-4 text-edu-muted" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm text-edu-text group-hover:text-edu-accent transition-colors truncate">
                            {lang === "en" && leader.nameEn ? leader.nameEn : leader.name}
                          </p>
                          <p className="text-[10px] text-edu-muted truncate">
                            {leader.role}
                            {leader.era ? ` (${leader.era})` : ""}
                          </p>
                        </div>
                        {leaderEntry && (
                          <span className="shrink-0 text-[9px] text-edu-muted">
                            {leaderEntry.category === "キャラクター"
                              ? leaderEntry.tier
                                ? tlTier(leaderEntry.tier, lang)
                                : ""
                              : tlCategory(leaderEntry.category, lang)}
                          </span>
                        )}
                      </Link>
                    )
                  })}
                </div>
              </div>
            </RevealSection>
          )}

          {/* Description */}
          <RevealSection delay={300}>
            <div className="edu-card p-6 sm:p-8 mb-8">
              <h2 className="text-[11px] text-edu-muted mb-5 uppercase tracking-widest flex items-center gap-2">
                <Scroll className="w-3.5 h-3.5 text-edu-accent/60" />
                {tl("概要", "Overview", lang)}
              </h2>
              <div className="wiki-body">
                <WikiDescription
                  description={entry.description}
                  descriptionEn={entry.descriptionEn}
                  entryId={entry.id}
                  lang={lang}
                />
              </div>
            </div>
          </RevealSection>

          {/* Curated related terms (相互接続) */}
          {entry.related && entry.related.length > 0 && (
            <RevealSection delay={330}>
              <div className="edu-card p-6 sm:p-8 mb-8">
                <h2 className="text-[11px] text-edu-muted mb-5 uppercase tracking-widest flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-edu-accent/60" />
                  {tl("関連項目", "Related Terms", lang)}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {(entry.related
                    .map((rid) => ALL_ENTRIES.find((e) => e.id === rid))
                    .filter(Boolean) as typeof ALL_ENTRIES)
                    .map((rel) => (
                      <Link
                        key={rel.id}
                        href={`/wiki/${encodeURIComponent(rel.id)}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-edu-border bg-edu-surface/50 px-3 py-1.5 text-xs text-edu-text-dim transition-all hover:border-edu-accent/60 hover:text-edu-accent"
                      >
                        <span className="text-[9px] text-edu-muted">
                          {rel.entityType ? tlEntityType(rel.entityType, lang) : ""}
                        </span>
                        <span>{lang === "en" && rel.nameEn ? rel.nameEn : rel.name}</span>
                      </Link>
                    ))}
                </div>
              </div>
            </RevealSection>
          )}

          {/* Story links */}
          {(() => {
            const stories = getStoriesForEntry(entry.id)
            if (stories.length === 0) {
              return null
            }
            return (
              <RevealSection delay={350}>
                <div className="edu-card p-6 sm:p-8 mb-8">
                  <h2 className="text-[11px] text-edu-muted mb-5 uppercase tracking-widest flex items-center gap-2">
                    <BookOpen className="w-3.5 h-3.5 text-edu-accent/60" />
                    {tl("関連作品", "Related Stories", lang)}
                  </h2>
                  <div className="space-y-2">
                    {stories.map((story) => (
                      <Link
                        key={story.slug}
                        href={`/story/${story.slug}`}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl border border-edu-border bg-edu-surface/50 text-sm text-edu-text-dim hover:text-edu-text hover:bg-edu-surface hover:border-edu-border-bright transition-all duration-300"
                      >
                        <BookOpen className="w-4 h-4 shrink-0 text-edu-muted" />
                        <span className="truncate">{story.title}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </RevealSection>
            )
          })()}

          {entry.category === "キャラクター" && <CharacterLinks result={detail} lang={lang} />}

          {/* Related entries — AI-powered */}
          <RevealSection delay={400}>
            <div className="mb-8">
              <h2 className="text-[11px] text-edu-muted mb-4 uppercase tracking-widest flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-edu-accent/60" />
                {tl("関連エントリ", "Related Entries", lang)}
                {aiRelatedIds && !aiLoading && (
                  <span className="text-[9px] text-edu-accent/40 normal-case tracking-normal">
                    AI
                  </span>
                )}
              </h2>
              {aiLoading ? (
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-3">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="edu-card p-3 text-center animate-pulse">
                      <div className="w-10 h-10 rounded-full mx-auto mb-2 bg-edu-surface" />
                      <div className="h-3 w-16 mx-auto rounded bg-edu-surface" />
                    </div>
                  ))}
                </div>
              ) : relatedEntries.length > 0 ? (
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-3">
                  {relatedEntries.map((rel) => (
                    <Link
                      key={rel.id}
                      href={`/wiki/${encodeURIComponent(rel.id)}`}
                      className="edu-card p-3 text-center group"
                    >
                      <div className="w-10 h-10 rounded-full mx-auto mb-2 overflow-hidden border border-edu-border bg-edu-surface flex items-center justify-center">
                        {rel.image ? (
                          <Image
                            src={rel.image}
                            alt={rel.name}
                            width={40}
                            height={40}
                            sizes="40px"
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <User className="w-3.5 h-3.5 text-edu-muted" />
                        )}
                      </div>
                      <p className="text-[11px] text-edu-text group-hover:text-edu-accent transition-colors truncate">
                        {lang === "en" && rel.nameEn ? rel.nameEn : rel.name}
                      </p>
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          </RevealSection>

          {/* Prev/Next navigation */}
          <div className="flex justify-between py-8 border-t border-edu-border">
            {prevEntry ? (
              <Link
                href={`/wiki/${encodeURIComponent(prevEntry.id)}`}
                className="text-xs text-edu-muted hover:text-edu-accent transition-colors"
              >
                ← {lang === "en" && prevEntry.nameEn ? prevEntry.nameEn : prevEntry.name}
              </Link>
            ) : (
              <span />
            )}
            {nextEntry ? (
              <Link
                href={`/wiki/${encodeURIComponent(nextEntry.id)}`}
                className="text-xs text-edu-muted hover:text-edu-accent transition-colors"
              >
                {lang === "en" && nextEntry.nameEn ? nextEntry.nameEn : nextEntry.name} →
              </Link>
            ) : (
              <span />
            )}
          </div>
        </div>
      </main>

      <footer className="border-t border-edu-border py-6 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <Link
            href="/wiki"
            className="inline-flex items-center gap-1.5 text-xs text-edu-muted hover:text-edu-accent transition-colors"
          >
            <ArrowLeft className="w-3 h-3" />
            {tl("EDU 百科事典に戻る", "Back to EDU Encyclopedia", lang)}
          </Link>
        </div>
      </footer>
    </div>
  )
}
