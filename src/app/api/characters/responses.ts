import { NextResponse } from "next/server"
import type { State } from "@/app/wiki/state/living-model.mjs"
import { indexFromWealth } from "@/app/wiki/state/wealth-scale.mjs"
import { profileFor, type CharacterProfile } from "@/domains/wiki/character-profile"
import {
  IDENTITY_SOURCE, active, confirmedCount, currentStates, links, macroRegion, membersOf, nickname, pageOf, pages, person, portraitFor, ref, roster, stateOf, today,
} from "./graph"

const headers = { "Cache-Control": "private, no-store, max-age=0", "Netlify-CDN-Cache-Control": "no-store", "CDN-Cache-Control": "no-store" }
const aliasesFor = (cid: string) => nickname(cid)?.aliases ?? []

// Bounded, monotonic inverse of the shared wealth scale (wealth-scale.mjs).
// The old inline atan( w / 5 ) formula no longer matches the model's tanh scale.
const wealthIndex = (w: number) => indexFromWealth(w)

const profileOf = (cid: string): CharacterProfile => {
  const p = person(cid)
  return profileFor(cid, p?.identity ?? "", p?.identityEn ?? "")
}

const cohortSorted = () => {
  const { current } = currentStates()
  const sort = (f: (s: State) => number) => current.map(f).sort((x, y) => x - y)
  return { h: sort((s) => s.h), w: sort((s) => s.w), a: sort((s) => s.a) }
}
const below = (sorted: number[], v: number) => {
  let lo = 0, hi = sorted.length
  while (lo < hi) { const m = (lo + hi) >> 1; if ((sorted[m] ?? 0) < v) lo = m + 1; else hi = m }
  return sorted.length ? lo / sorted.length : 0
}
const requiredState = (cid: string) => {
  const s = stateOf(cid)
  if (!s || ![s.h, s.w, s.a, s.assets, s.debt].every(Number.isFinite)) throw new Error("Missing computed state: " + cid)
  return s
}
const mini = (cid: string) => { const s = requiredState(cid); return { h: s.h, wi: wealthIndex(s.w), a: s.a } }

/** Nearest neighbours in the current (health, wealth index, authority) space. */
function similar(cid: string, k: number) {
  const s = stateOf(cid)
  if (!s) return []
  const x = [s.h, wealthIndex(s.w), s.a], region = person(cid)?.regionEn ?? ""
  const { current } = currentStates()
  return active
    .map((p, i) => {
      const t = current[i]!
      return { id: p.id, d: Math.hypot(t.h - x[0]!, wealthIndex(t.w) - x[1]!, t.a - x[2]!), same: p.regionEn === region }
    })
    .filter((r) => r.id !== cid && pageOf(r.id) !== pageOf(cid))
    .sort((a, b) => a.d - b.d)
    .slice(0, k)
    .map((r) => ({ ...ref(pageOf(r.id)), distance: r.d, sameRegion: r.same }))
}

export function characterResponse(view: string | null, id: string | null) {
  const day = today()

  if (view === "population") {
    const { current } = currentStates()
    const rows = active.map((p, i) => {
      const s = current[i]!
      if (!s || ![s.h, s.w, s.a].every(Number.isFinite)) throw new Error("Missing state: " + p.id)
      return {
        id: pageOf(p.id), cid: p.id, portrait: portraitFor(p.id), status: p.status, aliases: [...new Set([...aliasesFor(p.id), ref(pageOf(p.id)).name, ref(pageOf(p.id)).nameEn])], name: p.name || p.formal, nameEn: p.nameEn || p.formalEn, formal: p.formal, formalEn: p.formalEn, region: p.region, regionEn: p.regionEn, macro: macroRegion(p.regionEn), role: p.role, roleEn: p.roleEn,
        h: s.h, w: s.w, wi: wealthIndex(s.w), a: s.a, assets: s.assets, debt: s.debt, care: s.care, pressure: s.pressure, opportunity: s.opportunity, expression: s.expression,
        profile: profileOf(p.id),
      }
    })
    return NextResponse.json({ day, schema: 3, source: IDENTITY_SOURCE, confirmedCount, rows }, { headers })
  }

  if (!id) {
    // One row per person: registry people owned by a Wiki entry are folded into that entry.
    const rows = pages.map((p) => {
      const members = membersOf.get(p.id) ?? (person(p.id) ? [p.id] : [])
      if (members.length !== 1) throw new Error("Invalid person mapping: " + p.id)
      const cid = members[0]!
      const r = person(cid)
      return { ...p, cid, portrait: portraitFor(cid), status: r?.status ?? "wiki-only", aliases: [...new Set(members.flatMap((cid) => [cid, ...aliasesFor(cid)]))], stateMembers: members.map((cid) => ({ cid, name: person(cid)?.name ?? cid, state: mini(cid), profile: profileOf(cid) })), region: r?.region ?? "", regionEn: r?.regionEn ?? "", role: r?.role ?? "", roleEn: r?.roleEn ?? "", wiki: !person(p.id), state: mini(cid), profile: profileOf(cid) }
    })
    return NextResponse.json({ day, schema: 3, source: IDENTITY_SOURCE, rows }, { headers })
  }

  // A registry ID folded into a Wiki entry redirects to that entry.
  if (pageOf(id) !== id) return NextResponse.json({ schema: 3, redirect: pageOf(id) }, { headers })
  const members = membersOf.get(id) ?? (person(id) ? [id] : [])
  const sorted = cohortSorted()
  const people = members.map((cid) => {
    const p = person(cid)!, s = requiredState(cid), n = nickname(cid)
    return {
      person: p,
      portrait: portraitFor(cid),
      nickname: n?.nickname ?? "", nicknameEn: n?.nicknameEn ?? "",
      profile: profileOf(cid),
      state: s ? { h: s.h, w: s.w, a: s.a, assets: s.assets, debt: s.debt, care: s.care, pressure: s.pressure, opportunity: s.opportunity, triad: s.triad, triadField: s.triadField } : null,
      percentile: s ? { h: below(sorted.h, s.h), w: below(sorted.w, s.w), a: below(sorted.a, s.a) } : null,
    }
  })
  const { out, back } = links()
  const mid = (v: number[]) => v[v.length >> 1] ?? 0
  const peersFrom = members.find((c) => stateOf(c))
  return NextResponse.json({
    id, day, schema: 3, cohort: active.length, confirmedCount, total: roster.length, source: IDENTITY_SOURCE,
    median: { h: mid(sorted.h), w: mid(sorted.w), a: mid(sorted.a) },
    people,
    links: {
      mentions: (out.get(id) ?? []).map(ref),
      backlinks: [...new Set(back.get(id) ?? [])].map(ref).filter((r) => r.id !== id),
      similar: peersFrom ? similar(peersFrom, 8) : [],
    },
  }, { headers })
}
