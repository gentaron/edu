/** Build the local portrait files and character data snapshots. */
import { createHash } from "node:crypto"
import { mkdir, writeFile, rm } from "node:fs/promises"
import { join } from "node:path"
import sharp from "sharp"
import portraitArt from "../src/app/wiki/state/portrait-art.json"
import {
  roster,
  pages,
  pageOf,
  portraitFor,
  portraitPresentation,
} from "../src/app/api/characters/graph"
import { characterResponse } from "../src/app/api/characters/responses"
import { drawPortrait, ASSET_ROOT } from "../src/app/wiki/_components/portrait-design"
import { characterKey } from "../src/app/wiki/_components/character-search"
async function main() {
  const root = join(process.cwd(), "public", ASSET_ROOT)
  await rm(root, { recursive: true, force: true })
  for (const sub of ["pfp", "data", "data/detail"])
    await mkdir(join(root, sub), { recursive: true })
  const seen = new Set<string>()
  const rasterHashes = new Set<string>()
  const illustrations: Readonly<Record<string, string | undefined>> = portraitArt
  const invalidId = Object.keys(illustrations).find(
    (id) => !roster.some((p) => p.id === id && portraitFor(id).generated)
  )
  if (invalidId) throw new Error("Illustration needs an unmapped roster ID: " + invalidId)
  let generated = 0
  let illustrated = 0
  for (const p of roster) {
    const svg = drawPortrait(p.id, portraitPresentation(p.id))
    if (seen.has(svg)) throw Error("Duplicate SVG face: " + p.id)
    seen.add(svg)
    await writeFile(join(root, "pfp", p.id + ".svg"), svg)
    if (!portraitFor(p.id).generated) continue
    const illustration = illustrations[p.id]
    const portrait = illustration
      ? Buffer.from(illustration, "base64")
      : await sharp(Buffer.from(svg)).webp({ quality: 86 }).toBuffer()
    if (portrait.toString("ascii", 8, 12) !== "WEBP") throw new Error("Invalid WebP: " + p.id)
    const hash = createHash("sha256").update(portrait).digest("hex")
    if (rasterHashes.has(hash)) throw new Error("Duplicate WebP face: " + p.id)
    rasterHashes.add(hash)
    await writeFile(join(root, "pfp", p.id + ".webp"), portrait)
    generated++
    if (illustration) illustrated++
  }
  const save = async (file: string, view: string | null, id: string | null) => {
    const data = await characterResponse(view, id).json()
    if (data.schema !== 3) throw Error("Invalid schema")
    if (
      !id &&
      (data.rows.length !== roster.length ||
        !data.rows.every(
          (r: {
            state?: { h: number; wi: number; a: number }
            h?: number
            w?: number
            a?: number
          }) =>
            view === "population"
              ? [r.h, r.w, r.a].every(Number.isFinite)
              : !!r.state && [r.state.h, r.state.wi, r.state.a].every(Number.isFinite)
        ))
    )
      throw Error("Incomplete roster: " + file)
    if (id && !data.redirect && (data.people.length !== 1 || !data.people[0].state))
      throw Error("Missing detail: " + id)
    await writeFile(join(root, "data", file + ".json"), JSON.stringify(data))
  }
  await save("directory", null, null)
  await save("population", "population", null)
  for (const p of pages) await save("detail/" + characterKey(p.id), null, p.id)
  for (const p of roster)
    if (pageOf(p.id) !== p.id) await save("detail/" + characterKey(p.id), null, p.id)
  await save("detail/" + characterKey("Tina/Gue"), null, "Tina/Gue")
  const report = {
    total: roster.length,
    generated,
    existing: roster.length - generated,
    illustrated,
    procedural: generated - illustrated,
    fallbackPortraits: seen.size,
    pages: pages.length,
    computed: roster.length,
  }
  await writeFile(join(root, "manifest.json"), JSON.stringify(report))
  console.log("Character assets:", JSON.stringify(report))
}
main().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
