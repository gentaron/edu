"use client"

import React, { useState, useMemo, useEffect, Suspense } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import {
  Search,
  Users,
  Crown,
  Star,
  Sparkles,
  Scroll,
  BookOpen,
  ChevronRight,
  ArrowLeft,
  Download,
  Atom,
  Newspaper,
} from "lucide-react"
import { ALL_ENTRIES } from "@/domains/wiki/wiki.data"
import type { WikiEntry } from "@/types/wiki"
import { asWikiId } from "@/platform/schemas/branded"
import { fetchCharacterJSON, characterMatch } from "./_components/character-search"
import { CharacterPortrait } from "./_components/character-portrait"
import { CharacterDirectory, Mini, type DirectoryRow } from "./_components/character-directory"
import { type Lang, tl, tlTier } from "@/lib/lang"
import { useLang } from "@/lib/use-lang"

type Category = "キャラクター" | "用語" | "組織" | "地理" | "技術" | "歴史" | "科学"

const CATEGORIES: {
  key: Category
  label: string
  labelEn: string
  icon: React.ComponentType<{ className?: string }>
  color: string
}[] = [
  {
    key: "キャラクター",
    label: "キャラクター",
    labelEn: "Characters",
    icon: Users,
    color: "text-amber-400",
  },
  { key: "組織", label: "組織", labelEn: "Organizations", icon: Crown, color: "text-indigo-400" },
  { key: "地理", label: "地理", labelEn: "Geography", icon: Star, color: "text-emerald-400" },
  { key: "技術", label: "技術", labelEn: "Technology", icon: Sparkles, color: "text-cyan-400" },
  { key: "用語", label: "用語", labelEn: "Terms", icon: BookOpen, color: "text-pink-400" },
  { key: "歴史", label: "歴史", labelEn: "History", icon: Scroll, color: "text-orange-400" },
  { key: "科学", label: "科学", labelEn: "Science", icon: Atom, color: "text-violet-400" },
]

const BORDER_COLORS: Record<Category, string> = {
  キャラクター: "border-l-amber-400",
  組織: "border-l-indigo-400",
  地理: "border-l-emerald-400",
  技術: "border-l-cyan-400",
  用語: "border-l-pink-400",
  歴史: "border-l-orange-400",
  科学: "border-l-violet-400",
}

/** Registry characters without a hand-written entry (one page per person, names from edutext). */
const registryEntry = (p: DirectoryRow): WikiEntry => ({
  id: asWikiId(p.id),
  name: p.name,
  nameEn: p.nameEn || undefined,
  category: "キャラクター",
  subCategory: p.region || undefined,
  description: [p.region, p.role].filter(Boolean).join(" / "),
  descriptionEn: [p.regionEn, p.roleEn].filter(Boolean).join(" / "),
})

function WikiLoading() {
  return (
    <main className="min-h-screen bg-edu-bg pt-14 sm:pt-16 pb-16 sm:pb-20">
      <div className="max-w-3xl mx-auto px-4 pt-8">
        <div className="animate-pulse">
          <div className="h-7 w-48 bg-edu-surface rounded mb-2" />
          <div className="h-4 w-64 bg-edu-surface rounded mb-6" />
          <div className="h-10 bg-edu-surface rounded-lg mb-8" />
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-40 bg-edu-surface rounded-lg mb-4" />
          ))}
        </div>
      </div>
    </main>
  )
}

function WikiPage() {
  const searchParams = useSearchParams()
  const categoryParam = searchParams.get("category") as Category | null
  const [search, setSearch] = useState("")
  const { lang } = useLang()

  const isSearching = search.trim().length > 0
  const showCategory = !isSearching && categoryParam
  const [directory, setDirectory] = useState<DirectoryRow[] | null>(null)
  const [directoryError, setDirectoryError] = useState(false)
  const needRegistry = isSearching || categoryParam === "キャラクター"
  useEffect(() => {
    if (!needRegistry || directory || directoryError) return
    fetchCharacterJSON<{ rows: DirectoryRow[] }>("/api/characters/directory", d => Array.isArray(d.rows) && d.rows.every(r => typeof r.id === "string" && !!r.state && [r.state.h,r.state.wi,r.state.a].every(Number.isFinite)))
      .then((d) => setDirectory(d.rows))
      .catch(() => setDirectoryError(true))
  }, [needRegistry, directory, directoryError])
  const registry = useMemo(() => (directory ? directory.filter((r) => !r.wiki).map(registryEntry) : null), [directory])
  const entries = useMemo(() => [...ALL_ENTRIES, ...(registry ?? [])], [registry])

  const directoryById = useMemo(() => new Map((directory ?? []).map(r => [r.id, r])), [directory])
  const searchResults = useMemo(() => {
    if (!isSearching) {
      return []
    }
    const q = search.toLowerCase().trim()
    return entries.filter(
      (e) =>
        characterMatch(q, [e.id, e.name, e.nameEn, ...(directoryById.get(e.id)?.aliases ?? [])]) >= 0 ||
        (e.nameEn && e.nameEn.toLowerCase().includes(q)) ||
        e.description.toLowerCase().includes(q) ||
        (e.descriptionEn && e.descriptionEn.toLowerCase().includes(q))
    )
  }, [search, isSearching, entries, directoryById])

  const categoryEntries = useMemo(() => {
    if (!showCategory || !categoryParam) {
      return []
    }
    return entries.filter((e) => e.category === categoryParam)
  }, [showCategory, categoryParam, entries])

  const grouped = useMemo(() => {
    const map: Partial<Record<Category, typeof ALL_ENTRIES>> = {}
    for (const cat of CATEGORIES.map((c) => c.key)) {
      map[cat] = ALL_ENTRIES.filter((e) => e.category === cat)
    }
    return map
  }, [])

  function getRepresentatives(category: Category, count: number) {
    const entries = grouped[category] || []
    const tierOrder: Record<string, number> = {
      "神格・歴史的人物": 0,
      "Tier 1": 1,
      "Tier 2": 2,
      "Tier 3": 3,
    }
    return [...entries]
      .sort((a, b) => {
        const ta = tierOrder[a.tier || ""] ?? 9
        const tb = tierOrder[b.tier || ""] ?? 9
        return ta - tb || a.name.localeCompare(b.name)
      })
      .slice(0, count)
  }

  function getTierCounts(category: Category) {
    const entries = grouped[category] || []
    const counts: Record<string, number> = {}
    for (const e of entries) {
      const tier = e.tier || "未分類"
      counts[tier] = (counts[tier] || 0) + 1
    }
    return Object.entries(counts).sort(([a], [b]) => {
      const order: Record<string, number> = {
        "神格・歴史的人物": 0,
        "Tier 1": 1,
        "Tier 2": 2,
        "Tier 3": 3,
      }
      return (order[a] ?? 9) - (order[b] ?? 9)
    })
  }

  // Find the category label for category param
  const activeCategoryConfig = categoryParam
    ? CATEGORIES.find((c) => c.key === categoryParam)
    : null

  return (
    <main className="min-h-screen bg-edu-bg pt-14 sm:pt-16 pb-16 sm:pb-20">
      {/* Header + Search */}
      <div className="max-w-3xl mx-auto px-4 pt-8 pb-6">
        <div className="flex items-center justify-between gap-4 mb-1">
          <h1 className="text-xl font-bold text-edu-text">
            {tl("EDU Wiki 百科事典", "EDU Wiki Encyclopedia", lang)}
          </h1>
          <a
            href="/api/export?format=html&category=all"
            className="inline-flex items-center gap-1.5 text-xs text-edu-muted bg-edu-surface border border-edu-border rounded-lg px-3 py-1.5 hover:border-edu-accent hover:text-edu-accent transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            {tl("エクスポート", "Export", lang)}
          </a>
        </div>
        <p className="text-xs text-edu-muted mb-6">
          {ALL_ENTRIES.length} {tl("件", "entries", lang)} —{" "}
          {tl(
            "キャラクター・組織・地理・技術・用語・歴史・科学",
            "Characters · Organizations · Geography · Technology · Terms · History · Science",
            lang
          )}
        </p>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-edu-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={tl("Wiki内を検索...", "Search wiki...", lang)}
            className="w-full bg-edu-surface border border-edu-border rounded-lg pl-10 pr-4 py-2.5 text-sm text-edu-text placeholder:text-edu-muted focus:outline-none focus:border-edu-accent"
          />
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4">
        {!isSearching && !showCategory && (
          <Link href="/wiki?category=キャラクター" className="block edu-card p-4 mb-5 border border-edu-border hover:border-edu-accent">
            <span className="text-sm font-bold text-edu-text">{tl("キャラクター名鑑", "Character directory", lang)}</span>
            <p className="text-xs text-edu-muted mt-1">{tl("全員の健康・資産・権威名声の現在地", "Current health, wealth and authority of everyone", lang)}</p>
          </Link>
        )}
        {!isSearching && !showCategory && (
          <Link href="/wiki/analytics" className="relative block overflow-hidden rounded-2xl border border-cyan-300/20 bg-gradient-to-br from-cyan-400/10 via-sky-500/5 to-violet-500/10 p-4 mb-5 hover:border-cyan-300/50">
            <span className="text-sm font-bold text-edu-text">{tl("人口分析スタジオ", "Population analytics studio", lang)}</span>
            <p className="text-xs text-edu-muted mt-1">{tl("分布・偏差・相関・地域比較・格差を多角的に", "Distributions, deviations, correlations, regional comparison and inequality", lang)}</p>
          </Link>
        )}
        {!isSearching && !showCategory && (
          <Link href="/blog" className="relative block overflow-hidden rounded-2xl border border-violet-300/20 bg-gradient-to-br from-violet-400/10 via-indigo-500/5 to-sky-400/10 p-4 mb-5 hover:border-violet-300/50">
            <span className="inline-flex items-center gap-2 text-sm font-bold text-edu-text">
              <Newspaper className="w-4 h-4 text-violet-300" />
              {tl("Genesis Vault 科学ブログ", "Genesis Vault Science Blog", lang)}
            </span>
            <p className="text-xs text-edu-muted mt-1">
              {tl(
                "「エウレカと未来を見る」— 科学・物理学・先端テクノロジー専門用語大全を、ミナ・エウレカが未来志向で読み解く",
                "“Seeing the future with Eureka” — Mina Eureka reads the science, physics and frontier-tech glossary toward the future",
                lang
              )}
            </p>
          </Link>
        )}
        {/* Search results */}
        {isSearching ? (
          <div>
            <p className="text-xs text-edu-muted mb-4">
              {tl(`「${search}」の検索結果:`, `Search results for "${search}":`, lang)}{" "}
              {searchResults.length}
              {tl("件", " entries", lang)}
            </p>
            {searchResults.length === 0 ? (
              <p className="text-xs text-edu-muted text-center py-12">
                {tl("該当するエントリがありません", "No matching entries found", lang)}
              </p>
            ) : (
              <div className="space-y-2">
                {searchResults.map((entry) => (
                  <Link
                    key={entry.id}
                    href={`/wiki/${encodeURIComponent(entry.id)}`}
                    className={`block edu-card p-3 border-l-[3px] ${BORDER_COLORS[entry.category] || "border-l-edu-border"} hover:border-edu-accent transition-colors`}
                  >
                    <div className="flex flex-wrap items-center gap-2 mb-0.5">
                      {entry.category === "キャラクター" && directoryById.get(entry.id)?.portrait && <CharacterPortrait key={entry.id} portrait={directoryById.get(entry.id)!.portrait!} name={entry.name} size={40} className="h-10 w-10" />}
                      <span className="text-xs font-medium text-edu-text">
                        {lang === "en" && entry.nameEn ? entry.nameEn : entry.name}
                      </span>
                      {entry.category === "キャラクター" && directoryById.has(entry.id) && <Mini s={directoryById.get(entry.id)!.state} lang={lang} />}
                      {entry.nameEn && lang !== "en" && (
                        <span className="text-[10px] text-edu-muted">{entry.nameEn}</span>
                      )}
                      {entry.name &&
                        lang === "en" &&
                        entry.nameEn &&
                        entry.name !== entry.nameEn && (
                          <span className="text-[10px] text-edu-muted">{entry.name}</span>
                        )}
                    </div>
                    <p className="text-[11px] text-edu-muted leading-relaxed line-clamp-2">
                      {(lang === "en" && entry.descriptionEn
                        ? entry.descriptionEn
                        : entry.description
                      ).slice(0, 100)}
                      {(lang === "en" && entry.descriptionEn
                        ? entry.descriptionEn
                        : entry.description
                      ).length > 100
                        ? "…"
                        : ""}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        ) : showCategory && categoryParam === "キャラクター" ? (
          <div>
            <Link href="/wiki" className="inline-flex items-center gap-1 text-xs text-edu-muted hover:text-edu-accent transition-colors mb-4">
              <ChevronRight className="w-3 h-3 rotate-180" />
              {tl("カテゴリ一覧に戻る", "Back to categories", lang)}
            </Link>
            <h2 className="mb-1 bg-gradient-to-r from-cyan-200 via-sky-200 to-violet-200 bg-clip-text text-2xl font-semibold text-transparent">{tl("キャラクター名鑑", "Character directory", lang)}</h2>
            <p className="mb-4 text-xs text-edu-muted">{tl("1人1ページ。全登録人物を計算。原典現代未確認・Wiki独自の人物は仮定値として表示。", "One page per person. All characters are modeled; unconfirmed and Wiki-only identities are conditional.", lang)}</p>
            <CharacterDirectory rows={directory} error={directoryError} lang={lang} />
          </div>
        ) : showCategory && activeCategoryConfig ? (
          /* Category detail view */
          <div>
            <Link
              href="/wiki"
              className="inline-flex items-center gap-1 text-xs text-edu-muted hover:text-edu-accent transition-colors mb-4"
            >
              <ChevronRight className="w-3 h-3 rotate-180" />
              {tl("カテゴリ一覧に戻る", "Back to categories", lang)}
            </Link>
            <div className="flex items-center gap-2 mb-6">
              <activeCategoryConfig.icon className={`w-4 h-4 ${activeCategoryConfig.color}`} />
              <h2 className="text-sm font-bold text-edu-text">
                {lang === "en" ? activeCategoryConfig.labelEn : activeCategoryConfig.label}
              </h2>
              <span className="text-[10px] text-edu-muted">
                {categoryEntries.length}
                {tl("件", " entries", lang)}
              </span>
            </div>
            {categoryParam === "科学" && (
              <p className="mb-4 text-xs text-edu-muted leading-relaxed">
                {tl(
                  "科学・物理学・先端テクノロジー専門用語大全（第1〜5部・30章）。各章は実体種別「分野」であり、人物・生命体ではない概念・理論・装置の集覧です。個々の用語には【理論】【概念】【方程式・法則】などのラベルが付いています。",
                  "The science, physics and frontier-tech glossary (Parts I–V, 30 chapters). Each chapter is a field entry — a collection of concepts, theories and instruments that are not persons or life forms. Individual terms carry labels such as 【Theory】 and 【Concept】.",
                  lang
                )}
              </p>
            )}
            {categoryEntries.length === 0 ? (
              <p className="text-xs text-edu-muted text-center py-12">
                {tl("該当するエントリがありません", "No matching entries found", lang)}
              </p>
            ) : (
              <div className="space-y-2">
                {categoryEntries.map((entry) => (
                  <Link
                    key={entry.id}
                    href={`/wiki/${encodeURIComponent(entry.id)}`}
                    className={`block edu-card p-3 border-l-[3px] ${BORDER_COLORS[entry.category] || "border-l-edu-border"} hover:border-edu-accent transition-colors`}
                  >
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-xs font-medium text-edu-text">
                        {lang === "en" && entry.nameEn ? entry.nameEn : entry.name}
                      </span>
                      {entry.nameEn && lang !== "en" && (
                        <span className="text-[10px] text-edu-muted">{entry.nameEn}</span>
                      )}
                      {entry.name &&
                        lang === "en" &&
                        entry.nameEn &&
                        entry.name !== entry.nameEn && (
                          <span className="text-[10px] text-edu-muted">{entry.name}</span>
                        )}
                      {entry.tier && (
                        <span className="text-[10px] text-edu-muted bg-edu-surface px-1.5 py-0.5 rounded">
                          {tlTier(entry.tier, lang)}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-edu-muted leading-relaxed line-clamp-2">
                      {(lang === "en" && entry.descriptionEn
                        ? entry.descriptionEn
                        : entry.description
                      ).slice(0, 100)}
                      {(lang === "en" && entry.descriptionEn
                        ? entry.descriptionEn
                        : entry.description
                      ).length > 100
                        ? "…"
                        : ""}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        ) : (
          /* Default: category summaries */
          <div className="space-y-6">
            {CATEGORIES.map((cat) => {
              const entries = grouped[cat.key] || []
              if (entries.length === 0) {
                return null
              }
              const representatives = getRepresentatives(cat.key, 8)
              const tierCounts = getTierCounts(cat.key)
              const Icon = cat.icon

              return (
                <section key={cat.key} className="edu-card p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Icon className={`w-4 h-4 ${cat.color}`} />
                      <h2 className="text-sm font-bold text-edu-text">
                        {lang === "en" ? cat.labelEn : cat.label}
                      </h2>
                      <span className="text-[10px] text-edu-muted">{entries.length}</span>
                    </div>
                  </div>

                  {tierCounts.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {tierCounts.map(([tier, count]) => (
                        <span
                          key={tier}
                          className="text-[10px] text-edu-muted bg-edu-surface px-2 py-0.5 rounded"
                        >
                          {tlTier(tier, lang)}: {count}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-x-3 gap-y-1 mb-3">
                    {representatives.map((entry) => (
                      <Link
                        key={entry.id}
                        href={`/wiki/${encodeURIComponent(entry.id)}`}
                        className="text-xs text-edu-accent hover:text-edu-accent2 transition-colors"
                      >
                        {lang === "en" && entry.nameEn ? entry.nameEn : entry.name}
                      </Link>
                    ))}
                    <span className="text-xs text-edu-muted">...</span>
                  </div>

                  <Link
                    href={`/wiki?category=${encodeURIComponent(cat.key)}`}
                    className="inline-flex items-center gap-1 text-[10px] text-edu-muted hover:text-edu-accent transition-colors"
                  >
                    {tl(`全${entries.length}件を見る`, `View all ${entries.length} entries`, lang)}{" "}
                    <ChevronRight className="w-3 h-3" />
                  </Link>
                </section>
              )
            })}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-edu-border mt-12 py-8 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-edu-muted hover:text-edu-accent transition-colors"
          >
            <ArrowLeft className="w-3 h-3" />
            {tl("メインページに戻る", "Back to main page", lang)}
          </Link>
        </div>
      </footer>
    </main>
  )
}

export default function WikiPageWrapper() {
  return (
    <Suspense fallback={<WikiLoading />}>
      <WikiPage />
    </Suspense>
  )
}
