// @vitest-environment node
import { describe, expect, it } from "vitest"
import { ALL_ENTRIES } from "@/domains/wiki/wiki.data"
import identity from "@/app/wiki/state/identity.json"
import { drawPortrait, presentationFor } from "@/app/wiki/_components/portrait-design"
import { pages, pageOf, ownerOf, membersOf, roster, stateOf, portraitFor, portraitPresentation, mentionsIn, links } from "./graph"

const norm = (s: string) => s.replace(/[\s・·\-‐－=＝_（）()／/「」"'.,，、]/g, "").toLowerCase()

describe("character identity graph", () => {
  it("has exactly one page per person", () => {
    const ids = pages.map((p) => p.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const p of roster) {
      const page = pageOf(p.id)
      expect(ids).toContain(page)
      // a person folded into a Wiki entry never also has a registry page
      if (ownerOf.has(p.id)) expect(ids).not.toContain(p.id)
    }
    const claimed = [...membersOf.values()].flat()
    expect(new Set(claimed).size).toBe(claimed.length)
    expect(ids.length).toBe(roster.length)
    expect(new Set(roster.map(p => pageOf(p.id))).size).toBe(roster.length)
    expect(ids).not.toContain("Tina/Gue")
    for (const p of roster) {
      const state = stateOf(p.id)
      expect(state, p.id).toBeDefined()
      expect([state!.h, state!.w, state!.a].every(Number.isFinite), p.id).toBe(true)
    }
  })
  it("generates a stable unique portrait for every character", () => {
    const faces = roster.map(p => drawPortrait(p.id, portraitPresentation(p.id)))
    expect(new Set(faces).size).toBe(roster.length)
    expect(roster.every(p => portraitFor(p.id).fallback.endsWith(".svg"))).toBe(true)
    expect(drawPortrait("C281", "masculine")).toBe(drawPortrait("C281", "masculine"))
    expect(presentationFor("Transgender woman")).toBe("feminine")
    expect(presentationFor("Pansexual")).toBe("unspecified")
  })
  it("resolves verified existing portraits by stable identity without changing fallbacks", () => {
    const expected = {
      "C049": "ArifAlFatima.png",
      "C107": "ArthurGrimm.png",
      "C139": "ElanaCeles.png",
      "C016": "GeorgZima.png",
      "C086": "GuaradoBray.png",
      "C048": "HansSturm.png",
      "C045": "JakeGartner.png",
      "C081": "JunShirota.png",
      "C019": "LeahCarter.png",
      "C122": "LianaSolis.png",
      "C111": "NathanCorind.png",
      "C047": "SerenaValeria.png",
      "C077": "ShinjiAkatsu.png",
      "C083": "TelkinsWhiteberg.png",
      "C046": "VictorVonAugusta.png",
      "C080": "ZenYazaki.png",
      "C113": "ArzenCarline.png",
      "C123": "GraymondHauser.png",
      "C124": "MadrisCarnel.png",
      "C104": "ElliotStrass.png",
      "C082": "KofourieEvanhardheim.png",
      "C076": "PeresiaSeroTarinkov.png",
      "C085": "SebastresKarva.png",
      "C093": "AkariNishimiya.png",
      "C090": "Kururu.png",
      "C088": "MarieTheresia.png",
      "C079": "SumireUenishi.png",
      "C078": "YuumaAkashi.png",
      "C084": "JanVolsche.png",
      "C159": "Alfer.png",
      "C087": "TomRezzia.png",
      "C092": "YuiMari.png",
      "C187": "C187ChenMingche.png",
      "C188": "C188XuRuoheng.png",
      "C189": "C189ShenYuwei.png",
      "C190": "C190TangZiyu.png",
      "C191": "C191ZhouJingxing.png",
      "C192": "C192LiangQingyao.png"
    }
    const urls = Object.entries(expected).map(([id, filename]) => {
      expect(roster.some(p => p.id === id)).toBe(true)
      const p = portraitFor(id)
      expect(p.src).toBe("https://raw.githubusercontent.com/gentaron/image/main/" + filename)
      expect(p.generated).toBe(false)
      expect(p.fallback.endsWith(".svg")).toBe(true)
      return p.src
    })
    expect(new Set(urls).size).toBe(urls.length)
  })
  it("links every Wiki character whose name matches an edutext alias", () => {
    const alias = new Map<string, Set<string>>()
    for (const [cid, p] of Object.entries(identity.people)) for (const a of p.aliases) alias.set(norm(a), (alias.get(norm(a)) ?? new Set()).add(cid))
    for (const e of ALL_ENTRIES.filter((x) => x.category === "キャラクター")) {
      const hits = new Set([e.id, e.name, e.nameEn ?? ""].filter(Boolean).flatMap((k) => [...(alias.get(norm(k)) ?? [])]))
      if (hits.size > 0) expect(membersOf.has(e.id), `${e.id} matches ${[...hits]} but is not linked — rerun scripts/sync-edutext-identity.py`).toBe(true)
    }
  })
  it("resolves edutext names to canonical pages", () => {
    expect(pageOf("C002")).toBe("ミナ・エウレカ・エルンスト")
    expect(pageOf("C012")).toBe("グエ")
    expect(pageOf("C013")).toBe("C013")
    expect(pageOf("Tina/Gue")).toBe("グエ")
    expect(membersOf.get("グエ")).toEqual(["C012"])
    expect(mentionsIn("ヴィルヘルミナ・エウレカ・アーネストが来た", "x")).toEqual(["ミナ・エウレカ・エルンスト"])
    expect(mentionsIn("Wilhelmina Eureka Ernest arrived", "x")).toEqual(["ミナ・エウレカ・エルンスト"])
  })
  it("builds mention and backlink graphs without self-links", () => {
    const { out, back } = links()
    for (const [from, to] of out) expect(to).not.toContain(from)
    expect([...back.values()].flat().length).toBe([...out.values()].flat().length)
  })
})
