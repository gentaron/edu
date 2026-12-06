import type { WikiId } from "@/platform/schemas/branded"

export type Category = "キャラクター" | "用語" | "組織" | "地理" | "技術" | "歴史" | "科学"

/**
 * 実体種別 — そのエントリが「人物・生命体」なのか、それ以外（概念・理論・組織・
 * 装置など）なのかを明示するラベル。人名・生命体ではない項目では、そのことを
 * 隠さず表示するために使う。科学用語大全では個々の概念・用語が1語1ページの
 * 個別エントリとなり、その種別（理論・概念・方程式・法則・材料 …）をここに持つ。
 */
export type EntityType =
  | "人物"
  | "生命体"
  | "種族"
  | "組織"
  | "場所"
  | "概念"
  | "理論"
  | "方程式・法則"
  | "機構・効果"
  | "現象・構造"
  | "観測・実験"
  | "装置・施設"
  | "組織・計画"
  | "方法・指標"
  | "材料"
  | "分野"

export interface SourceLink {
  url: string
  label: string
}

export interface LeaderEntry {
  id: WikiId
  name: string
  nameEn?: string
  role: string
  era?: string
}

export interface WikiEntry {
  id: WikiId
  name: string
  nameEn?: string
  category: Category
  subCategory?: string
  description: string
  descriptionEn?: string
  era?: string
  affiliation?: string
  tier?: string
  image?: string
  sourceLinks?: SourceLink[]
  leaders?: LeaderEntry[]
  /** 実体種別ラベル（人物 / 生命体 / 理論 / 概念 / 分野 …）。未設定なら従来どおり。 */
  entityType?: EntityType
  /**
   * 関連項目 — このエントリと接続する他エントリの id 配列。
   * 用語同士のネットワーク（接続）を明示的に張り、詳細ページの
   * 「関連エントリ」は AI より先にこの手動接続を表示する。
   */
  related?: string[]
}
