"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronDown, Menu, X } from "lucide-react"
import { tl, type Lang } from "@/lib/lang"
import { useLang } from "@/lib/use-lang"
import { LangToggle } from "@/platform/lang-toggle"

const primary = [
  { href: "/story", ja: "物語", en: "Stories" },
  { href: "/wiki", ja: "百科事典", en: "Wiki" },
]

const groups = [
  {
    id: "world",
    ja: "世界",
    en: "World",
    items: [
      { href: "/universe", ja: "宇宙構造", en: "Universe" },
      { href: "/civilizations", ja: "文明圏", en: "Civilizations" },
      { href: "/timeline", ja: "年表", en: "Timeline" },
      { href: "/factions", ja: "勢力", en: "Factions" },
      { href: "/technology", ja: "技術", en: "Technology" },
    ],
  },
  {
    id: "people",
    ja: "登場人物",
    en: "People",
    items: [
      { href: "/characters", ja: "キャラクター一覧", en: "Character roster" },
      { href: "/auralis", ja: "AURALIS", en: "AURALIS" },
      { href: "/mina", ja: "ミナ", en: "Mina" },
      { href: "/iris", ja: "アイリス", en: "Iris" },
      { href: "/liminal", ja: "リミナル", en: "Liminal" },
    ],
  },
  {
    id: "tools",
    ja: "ツール",
    en: "Tools",
    items: [
      { href: "/card-game", ja: "カードゲーム", en: "Card game" },
      { href: "/finance", ja: "E16マーケット", en: "E16 Market" },
      { href: "/ranking", ja: "世界長者番付", en: "Wealth ranking" },
    ],
  },
]

type NavItem = (typeof primary)[number]

function isActive(href: string, pathname: string) {
  return pathname === href || pathname.startsWith(href + "/")
}

function NavLink({
  item,
  pathname,
  lang,
  onClick,
  compact = false,
}: {
  item: NavItem
  pathname: string
  lang: Lang
  onClick?: () => void
  compact?: boolean
}) {
  const active = isActive(item.href, pathname)
  return (
    <Link
      href={item.href}
      onClick={onClick}
      aria-current={active ? "location" : undefined}
      className={`flex items-center rounded-lg text-sm transition-colors hover:bg-white/8 hover:text-edu-text ${compact ? "px-3 py-2" : "min-h-11 px-3 py-2.5"} ${active ? "bg-white/8 font-medium text-edu-accent" : "text-edu-text-dim"}`}
    >
      {tl(item.ja, item.en, lang)}
    </Link>
  )
}

export function Navigation() {
  const pathname = usePathname()
  const { lang, setLang } = useLang()
  const desktop = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const [mobileOpen, setMobileOpen] = useState(false)

  function closeDesktop() {
    desktop.current?.querySelector("details[open]")?.removeAttribute("open")
  }

  useEffect(() => {
    const handlePointer = (event: PointerEvent) => {
      if (event.target instanceof Node && !desktop.current?.contains(event.target)) closeDesktop()
    }
    const desktopScreen = window.matchMedia("(min-width: 64rem)")
    const handleResize = () => {
      if (desktopScreen.matches) dialog.current?.close()
      else closeDesktop()
    }
    document.addEventListener("pointerdown", handlePointer)
    desktopScreen.addEventListener("change", handleResize)
    return () => {
      document.removeEventListener("pointerdown", handlePointer)
      desktopScreen.removeEventListener("change", handleResize)
    }
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const before = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = before
    }
  }, [mobileOpen])

  return (
    <>
      <nav
        className="edu-navbar sticky top-0 z-[55] border-b border-edu-border/80"
        aria-label={tl("メインナビゲーション", "Main navigation", lang)}
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-8">
          <Link
            href="/"
            onClick={closeDesktop}
            className="text-[15px] font-semibold tracking-[0.12em] text-edu-text"
          >
            EDU
          </Link>
          <div
            ref={desktop}
            className="hidden items-center gap-1 lg:flex"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) closeDesktop()
            }}
          >
            {primary.map((item) => (
              <NavLink
                key={item.href}
                item={item}
                pathname={pathname}
                lang={lang}
                onClick={closeDesktop}
                compact
              />
            ))}
            {groups.map((group) => (
              <details
                className="group relative"
                name="edu-desktop-navigation"
                key={group.id}
                onKeyDown={(event) => {
                  if (event.key === "Escape") {
                    event.currentTarget.open = false
                    event.currentTarget.querySelector("summary")?.focus()
                  }
                }}
              >
                <summary className="flex cursor-pointer list-none items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-edu-text-dim hover:bg-white/8 hover:text-edu-text [&::-webkit-details-marker]:hidden">
                  <span
                    className={
                      group.items.some(({ href }) => isActive(href, pathname))
                        ? "text-edu-accent"
                        : undefined
                    }
                  >
                    {tl(group.ja, group.en, lang)}
                  </span>
                  <ChevronDown aria-hidden="true" className="size-3.5 group-open:rotate-180" />
                </summary>
                <div className="absolute top-full start-0 mt-2 min-w-44 whitespace-nowrap rounded-2xl border border-edu-border bg-edu-surface p-2 shadow-xl shadow-black/35">
                  {group.items.map((item) => (
                    <NavLink
                      key={item.href}
                      item={item}
                      pathname={pathname}
                      lang={lang}
                      onClick={closeDesktop}
                      compact
                    />
                  ))}
                </div>
              </details>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <LangToggle lang={lang} setLang={setLang} />
            <button
              type="button"
              className="grid size-11 place-items-center rounded-lg text-edu-text hover:bg-white/8 lg:hidden"
              aria-label={tl("メニューを開く", "Open menu", lang)}
              aria-controls="edu-mobile-navigation"
              aria-expanded={mobileOpen}
              onClick={() => {
                dialog.current?.showModal()
                setMobileOpen(true)
              }}
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </nav>

      <dialog
        ref={dialog}
        id="edu-mobile-navigation"
        className="edu-nav-dialog fixed inset-x-0 top-0 m-0 max-h-[100dvh] w-full max-w-none overflow-y-auto overscroll-contain rounded-b-3xl border-b border-edu-border bg-edu-surface px-4 pb-6 text-edu-text"
        aria-labelledby="edu-mobile-title"
        onClose={() => setMobileOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close()
        }}
      >
        <div className="mx-auto max-w-lg">
          <div className="flex h-14 items-center justify-between border-b border-edu-border">
            <h2 id="edu-mobile-title" className="px-3 font-semibold">
              EDU
            </h2>
            <button
              className="grid size-11 place-items-center rounded-lg hover:bg-white/8"
              type="button"
              aria-label={tl("メニューを閉じる", "Close menu", lang)}
              onClick={() => dialog.current?.close()}
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>
          <nav
            className="space-y-5 pt-3"
            aria-label={tl("モバイルナビゲーション", "Mobile navigation", lang)}
          >
            <div className="grid grid-cols-2 gap-2">
              {primary.map((item) => (
                <NavLink
                  key={item.href}
                  item={item}
                  pathname={pathname}
                  lang={lang}
                  onClick={() => dialog.current?.close()}
                />
              ))}
            </div>
            {groups.map((group) => (
              <section key={group.id} aria-labelledby={`edu-mobile-${group.id}`}>
                <h3
                  id={`edu-mobile-${group.id}`}
                  className="px-3 pb-1 text-xs font-semibold text-edu-muted"
                >
                  {tl(group.ja, group.en, lang)}
                </h3>
                <div className="grid grid-cols-2 gap-x-2">
                  {group.items.map((item) => (
                    <NavLink
                      key={item.href}
                      item={item}
                      pathname={pathname}
                      lang={lang}
                      onClick={() => dialog.current?.close()}
                    />
                  ))}
                </div>
              </section>
            ))}
          </nav>
        </div>
      </dialog>
    </>
  )
}
