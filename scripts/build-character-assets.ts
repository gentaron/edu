/** Build the local character data snapshots. Images are served from gentaron/image. */
import { mkdir, writeFile, rm } from "node:fs/promises"
import { join } from "node:path"
import { roster, pages, pageOf, portraitFor } from "../src/app/api/characters/graph"
import { characterResponse } from "../src/app/api/characters/responses"
import { ASSET_ROOT, IMAGE_ROOT, ILLUSTRATED_PORTRAIT_ROOT } from "../src/app/wiki/_components/portrait-design"
import { characterKey } from "../src/app/wiki/_components/character-search"

async function main() {
  const root = join(process.cwd(), "public", ASSET_ROOT)
  await rm(root, { recursive: true, force: true })
  await mkdir(join(root, "data/detail"), { recursive: true })
  const portraits = roster.map((person) => portraitFor(person.id))
  const fallbackPortraits = new Set(portraits.map(({ fallback }) => fallback))
  if (
    fallbackPortraits.size !== roster.length ||
    portraits.some(({ src, fallback }) => !src.startsWith(IMAGE_ROOT) || !fallback.startsWith(IMAGE_ROOT))
  ) {
    throw new Error("Character portrait URLs must be unique by fallback and hosted in gentaron/image")
  }
  const generated = portraits.filter((portrait) => portrait.generated).length
  const illustrated = portraits.filter(({ src }) => src.startsWith(ILLUSTRATED_PORTRAIT_ROOT)).length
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
    fallbackPortraits: fallbackPortraits.size,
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
