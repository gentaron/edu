export type Lang = "ja" | "en"

export function tl(ja: string, en: string, lang: Lang): string {
  return lang === "ja" ? ja : en
}

const CATEGORY_EN: Record<string, string> = {
  キャラクター: "Characters",
  用語: "Terms",
  組織: "Organizations",
  地理: "Geography",
  技術: "Technology",
  歴史: "History",
  科学: "Science",
}

const TIER_EN: Record<string, string> = {
  "神格・歴史的人物": "Divine & Historical Figures",
  歴史的人物: "Historical Figure",
  未分類: "Unclassified",
}

/** 実体種別ラベルの英訳。人物・生命体かどうかを含め、読者が一目で分かるようにする。 */
const ENTITY_TYPE_EN: Record<string, string> = {
  人物: "Person",
  生命体: "Life form",
  種族: "Species",
  組織: "Organization",
  場所: "Place",
  概念: "Concept",
  理論: "Theory",
  "方程式・法則": "Equation · Law",
  "機構・効果": "Mechanism · Effect",
  "現象・構造": "Phenomenon · Structure",
  "観測・実験": "Observation · Experiment",
  "装置・施設": "Instrument · Facility",
  "組織・計画": "Organization · Program",
  "方法・指標": "Method · Metric",
  材料: "Material",
  分野: "Field",
}

export function tlCategory(cat: string, lang: Lang): string {
  return lang === "en" && CATEGORY_EN[cat] ? CATEGORY_EN[cat] : cat
}

export function tlTier(tier: string, lang: Lang): string {
  return lang === "en" && TIER_EN[tier] ? TIER_EN[tier] : tier
}

export function tlEntityType(entityType: string, lang: Lang): string {
  return lang === "en" && ENTITY_TYPE_EN[entityType] ? ENTITY_TYPE_EN[entityType] : entityType
}
