// @vitest-environment node
import { NextRequest } from "next/server"
import { expect, it, vi } from "vitest"
import { GET } from "./route"

vi.mock("@/domains/wiki/wiki.data", () => ({
  ALL_ENTRIES: [
    { id: "s", category: "科学", name: "分光学", description: "スペクトル" },
    { id: "t", category: "技術", name: "分光器", description: "観測機器" },
  ],
}))

const request = (category: string) =>
  GET(new NextRequest("http://localhost/api/export?format=markdown&category=" + category))

it("exports only science entries when requested", async () => {
  const response = await request("science")
  expect(response.status).toBe(200)
  const body = await response.text()
  expect(body).toContain("E16百科事典 — 科学")
  expect(body).toContain("分光学")
  expect(body).not.toContain("分光器")
})

it("keeps all categories in the full export and rejects unknown filters", async () => {
  const body = await (await request("all")).text()
  expect(body).toContain("分光学")
  expect(body).toContain("分光器")
  expect((await request("unknown")).status).toBe(400)
})
