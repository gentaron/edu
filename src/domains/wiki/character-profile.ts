/**
 * 人物プロフィール — Character profile (gender + birthday) for every person.
 *
 * Coverage: the full registry (C001〜C186 正典台帳 + edutext 台帳のその他の登録
 * 人物 + Wiki 独自人物). Resolution order:
 *
 *  1. canon    — C001〜C186 / W0003 の正典値（characters-canon.data.ts、
 *                character-birthdays_JP/EN.txt に基づく。表示専用の推定値を含む）
 *  2. identity — 台帳の自己認識欄（woman / man / non-binary 等）から導出
 *  3. assigned — 正典・自己認識欄のない登録人物には、ID から安定導出した
 *                「台帳割当」値を収める（手描き肖像 presentationFor と同じ方針）。
 *                生年月日は月日のみ（生年は正典上未確定のため null）
 *
 * 値は表示専用。三相動態モデルには一切入らない（MODEL.md の保証を維持）。
 */
import { presentationFor, type Presentation } from "@/app/wiki/_components/portrait-design"
import {
  CANON_CHARACTERS,
  SLIME_WOMAN_PROFILE,
  formatMonthDay,
  type CanonCharacterProfile,
  type CanonGender,
} from "@/domains/stories/characters-canon.data"

export type GenderKey = "female" | "male" | "nonbinary" | "unknown"
export type ProfileSource = "canon" | "identity" | "assigned"
export type BirthdayKind = "birthday" | "commemoration" | "unset"

export interface CharacterProfile {
  gender: GenderKey
  /** "MM-DD" (canon or assigned) or null when unset */
  monthDay: string | null
  /** settled birth era (E499 only, canon C002) — most figures are unsettled in canon */
  birthEra: string | null
  kind: BirthdayKind
  source: ProfileSource
}

const CANON_BY_ID = new Map<string, CanonCharacterProfile>(
  [...CANON_CHARACTERS, SLIME_WOMAN_PROFILE].map((p) => [p.cid, p])
)

/** FNV-1a 32-bit — the same stable hash the state model uses for ID-seeded draws. */
export function stableHash(s: string): number {
  let h = 0x811c9dc5
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 0x01000193) >>> 0
  }
  return h >>> 0
}

const genderOfCanon = (g: CanonGender): GenderKey =>
  g === "女性" ? "female" : g === "男性" ? "male" : "unknown"

const genderOfPresentation = (p: Presentation): GenderKey | null => {
  if (p === "feminine") return "female"
  if (p === "masculine") return "male"
  if (p === "neutral") return "nonbinary"
  return null
}

/** Registry-assigned values: stable, derived from the person ID only, display-only. */
function assignedProfile(id: string): CharacterProfile {
  const h = stableHash("profile:" + id)
  const gender: GenderKey = h % 2 === 0 ? "female" : "male"
  const month = Math.floor(h / 2) % 12
  const day = Math.floor(h / 24) % 28
  return {
    gender,
    monthDay: `${String(month + 1).padStart(2, "0")}-${String(day + 1).padStart(2, "0")}`,
    birthEra: null,
    kind: "birthday",
    source: "assigned",
  }
}

/** Profile of one person: canon → identity → registry-assigned. */
export function profileFor(id: string, identity = "", identityEn = ""): CharacterProfile {
  const canon = CANON_BY_ID.get(id)
  if (canon) {
    return {
      gender: genderOfCanon(canon.gender),
      monthDay: canon.monthDay,
      birthEra: canon.birthEra,
      kind: canon.kind,
      source: "canon",
    }
  }
  const fromIdentity = genderOfPresentation(presentationFor(identityEn || identity))
  const assigned = assignedProfile(id)
  return fromIdentity ? { ...assigned, gender: fromIdentity, source: "identity" } : assigned
}

/** 性別ラベル: ja「女性 / 男性 / ノンバイナリー / —」 en "Female / Male / Non-binary / —" */
export function genderKeyLabel(key: GenderKey, lang: "ja" | "en"): string {
  switch (key) {
    case "female":
      return lang === "ja" ? "女性" : "Female"
    case "male":
      return lang === "ja" ? "男性" : "Male"
    case "nonbinary":
      return lang === "ja" ? "ノンバイナリー" : "Non-binary"
    default:
      return "—"
  }
}

/** 誕生日ラベル: ja「7月7日」/ en "Jul 7"、記念日は接頭辞付き、未設定は — */
export function birthdayKeyLabel(p: Pick<CharacterProfile, "monthDay" | "kind">, lang: "ja" | "en"): string {
  if (!p.monthDay) return "—"
  const date = formatMonthDay(p.monthDay, lang)
  if (p.kind === "commemoration") {
    return lang === "ja" ? `記念日 ${date}` : `Commem. ${date}`
  }
  return date
}

/** 出典バッジ: 正典 / 自己認識 / 台帳割当 */
export function profileSourceLabel(source: ProfileSource, lang: "ja" | "en"): string {
  switch (source) {
    case "canon":
      return lang === "ja" ? "正典" : "Canon"
    case "identity":
      return lang === "ja" ? "自己認識" : "Self-ID"
    default:
      return lang === "ja" ? "台帳割当" : "Registry-assigned"
  }
}
