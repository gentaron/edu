"use client"

import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { tl } from "@/lib/lang"
import { useLang } from "@/lib/use-lang"

const notes = [
  {
    ja: "ギガポリスとエヴァポリス",
    en: "Gigapolis and Evapolis",
    textJa: "エヴァトロンは街をエヴァポリスと改名した。ミナたちは旧名のギガポリスを使い続け、E475以降は旧名への復帰が進んだ。",
    textEn: "Evatron renamed the city Evapolis. Mina and others kept using Gigapolis, which returned to wider use after E475.",
  },
  {
    ja: "AURALISの二世代",
    en: "Two generations of AURALIS",
    textJa: "初代の中心はケイト・クラウディアとリリー・スタイナー。初代の人数は不明で、第二世代は5人で活動する。",
    textEn: "Kate Claudia and Lily Steiner led the first generation. Its size is unknown. The second generation has five members.",
  },
  {
    ja: "レイラの帰還",
    en: "Layla’s return",
    textJa: "レイラはE400に冷凍保存され、E522に目覚めた。復帰後はミナたちと同世代として活動する。",
    textEn: "Layla entered cryopreservation in E400 and woke in E522. She now serves alongside Mina’s generation.",
  },
]

export function ConsistencySection() {
  const { lang } = useLang()

  return (
    <section id="consistency" className="scroll-mt-16 py-9 sm:py-12" aria-labelledby="canon-notes">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-5 gap-y-2">
          <h2 id="canon-notes" className="text-2xl font-semibold tracking-tight text-edu-text sm:text-3xl">
            {tl("設定ノート", "Canon notes", lang)}
          </h2>
          <Link href="/story/canon-consistency-rulings" className="edu-link inline-flex items-center gap-1 text-sm">
            {tl("正典を読む", "Read the canon", lang)}
            <ChevronRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
        <ul className="divide-y divide-edu-border border-y border-edu-border">
          {notes.map((note) => (
            <li key={note.en} className="py-4">
              <h3 className="font-medium text-edu-text">{tl(note.ja, note.en, lang)}</h3>
              <p className="mt-1 max-w-3xl text-sm leading-relaxed text-edu-text-dim">
                {tl(note.textJa, note.textEn, lang)}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
