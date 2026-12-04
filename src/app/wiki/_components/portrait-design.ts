/** Portrait paths are shared by the API, static snapshots, and client. */
export type Presentation = "masculine" | "feminine" | "neutral" | "unspecified"
export interface Portrait {
  src: string
  fallback: string
  generated: boolean
}

export const ASSET_ROOT = "/character-assets/v1"
export const portraitPath = (id: string, extension: "svg" | "webp" = "svg") =>
  `${ASSET_ROOT}/pfp/${encodeURIComponent(id)}.${extension}`

export function presentationFor(identity: string): Presentation {
  if (/transgender woman|トランスジェンダー女性|^woman$|^女性$/i.test(identity)) return "feminine"
  if (/transgender man|トランスジェンダー男性|^man$|^男性$/i.test(identity)) return "masculine"
  if (/non.binary|ノンバイナリー/i.test(identity)) return "neutral"
  return "unspecified"
}

function random(seed: string) {
  let state = 2166136261
  for (const c of seed) state = Math.imul(state ^ c.charCodeAt(0), 16777619) >>> 0
  return () => {
    state += 0x6d2b79f5
    let n = Math.imul(state ^ (state >>> 15), state | 1)
    n ^= n + Math.imul(n ^ (n >>> 7), n | 61)
    return ((n ^ (n >>> 14)) >>> 0) / 4294967296
  }
}

const hairstyles = [
  "M78 109Q63 51 110 44Q142 24 173 54Q184 70 177 106Q159 76 134 70Q100 79 78 109Z",
  "M79 105Q64 53 105 42Q174 23 177 102L151 67Q128 94 104 66Z",
  "M78 105Q70 47 114 43Q158 18 177 74L177 106Q155 77 145 60Q115 81 78 105Z",
  "M76 131Q51 35 122 30Q194 27 182 131L159 72Q132 99 103 67Z",
  "M78 95Q80 48 128 46Q176 48 178 95Q158 66 128 70Q91 65 78 95Z",
  "M77 109Q64 74 91 54Q123 24 150 38Q189 54 175 107Q155 86 143 63Q117 85 77 109Z",
  "M78 119Q60 36 123 35Q195 35 180 119L164 74Q140 97 117 73L100 94Z",
  "M78 92Q82 43 127 45Q170 44 178 92Q159 75 153 78Q128 61 104 78Q89 74 78 92Z",
  "",
]

export function drawPortrait(id: string, presentation: Presentation): string {
  const next = random("EDU portrait v2:" + id)
  const range = (min: number, max: number) => Math.round(min + (max - min) * next())
  const pick = <T>(values: readonly T[]) => values[Math.floor(next() * values.length)]!

  const hue = range(0, 359)
  const skin = pick(["#f2c6a0", "#ddb390", "#cf956d", "#a57253", "#815840", "#654331", "#e5ba9b"])
  const hair = pick(["#25232b", "#4d352b", "#724c35", "#a97f50", "#c5bbb0", "#35455f", "#654b68"])
  const eyes = pick(["#374f61", "#5d4832", "#516b58", "#445886", "#614969", "#322e39"])
  const coat = pick(["#344458", "#243d3a", "#51475e", "#503942", "#384551", "#5a503b", "#343447"])
  const face = range(38, 49)
  const jaw = range(21, 34)
  const gap = range(20, 26)
  const eyeWidth = range(9, 13)
  const eyeHeight = range(4, 6)
  const nose = range(5, 9)
  const lip = range(12, 20)
  const chin = range(175, 187)
  const brow = range(5, 11)
  const neck = range(17, 22)
  const style = pick(
    presentation === "masculine" ? [0, 1, 2, 4, 5, 7, 8] : [0, 1, 2, 3, 4, 5, 6, 7]
  )
  const backHair = style === 3 || style === 6
  const accessory = range(0, 8)
  const jacket = range(0, 2)
  const smile = range(-3, 7)
  const turn = range(-9, 9)
  const tilt = range(-7, 7)
  const upperEye = (x: number) =>
    `M${x - eyeWidth} 116 Q${x} ${116 - eyeHeight * 2} ${x + eyeWidth} 116`
  const eye = (
    x: number
  ) => `<path d="${upperEye(x)}Q${x} ${116 + eyeHeight * 1.4} ${x - eyeWidth} 116Z" fill="#fff1e8"/>
    <circle cx="${x + Math.sign(turn)}" cy="115" r="${eyeHeight - 1}" fill="${eyes}"/>
    <circle cx="${x + Math.sign(turn)}" cy="115" r="2" fill="#171921"/>
    <circle cx="${x - 1}" cy="113" r="1.1" fill="#fff"/>
    <path d="${upperEye(x)}" fill="none" stroke="#33262d" stroke-width="1.7" stroke-linecap="round"/>
    <path d="M${x - eyeWidth} ${105 - brow / 3} Q${x} ${102 - brow} ${x + eyeWidth} ${104 - brow / 4}" fill="none" stroke="${hair}" stroke-width="3" stroke-linecap="round"/>`
  const glasses =
    accessory === 1
      ? `<g fill="none" stroke="#322e3a" stroke-width="2.5">
    <rect x="${128 - gap - 14}" y="106" width="28" height="20" rx="7"/>
    <rect x="${128 + gap - 14}" y="106" width="28" height="20" rx="7"/>
    <path d="M${142 - gap} 114Q128 109 ${114 + gap} 114"/>
  </g>`
      : ""
  const freckle =
    accessory === 2
      ? '<path d="M97 131h1m4 3h1m5-4h1m39 0h1m5 4h1m5-3h1" stroke="#784737" stroke-width="1.4" stroke-linecap="round" opacity=".58"/>'
      : ""
  const facialHair =
    presentation === "masculine" && accessory >= 7
      ? `<path d="M${93 + turn} 146Q128 166 ${163 + turn} 146Q158 174 128 ${chin}Q99 174 ${93 + turn} 146Z" fill="${hair}" opacity=".65"/>`
      : ""
  const collars = [
    "M82 201L106 184L128 209L150 184L174 201L150 229L128 218L106 229Z",
    "M87 205L105 186H151L169 205L157 215H99Z",
    "M83 200L105 188L128 202L151 188L173 200L160 212L128 205L96 212Z",
  ]

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
    <defs>
      <radialGradient id="background" cx=".25" cy=".18" r=".88">
        <stop stop-color="hsl(${hue} 37% 43%)"/><stop offset="1" stop-color="#111724"/>
      </radialGradient>
      <linearGradient id="shade" x1="0" y1=".22" x2="1" y2=".8">
        <stop stop-color="#fff0cc" stop-opacity=".2"/><stop offset=".55" stop-color="#a95857" stop-opacity=".06"/>
        <stop offset="1" stop-color="#2a1934" stop-opacity=".34"/>
      </linearGradient>
      <linearGradient id="jacket" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="${coat}"/><stop offset="1" stop-color="#171b29"/>
      </linearGradient>
      <path id="face" d="M${128 - face} 98Q${121 - face} 52 128 49Q${133 + face} 50 ${128 + face} 98L${125 + face} 140Q${128 + jaw} 172 128 ${chin}Q${128 - jaw} 174 ${131 - face} 140Z"/>
    </defs>
    <rect width="256" height="256" fill="url(#background)"/>
    <path d="M19 256Q26 214 82 196L109 181H147L174 196Q230 214 237 256Z" fill="url(#jacket)"/>
    ${backHair ? `<path d="M74 113Q62 37 128 32Q192 37 181 113L194 202Q174 224 128 215Q80 224 62 202Z" fill="${hair}"/>` : ""}
    <path d="M${128 - neck} 160H${128 + neck}V191Q128 213 ${128 - neck} 191Z" fill="${skin}"/>
    <path d="M${128 - neck} 171H${128 + neck}V188Q128 200 ${128 - neck} 184Z" fill="#513044" opacity=".27"/>
    <g transform="rotate(${tilt} 128 128) translate(${turn} 0)">
      <ellipse cx="${128 - face}" cy="122" rx="8" ry="12" fill="${skin}"/>
      <ellipse cx="${128 + face}" cy="122" rx="8" ry="12" fill="${skin}"/>
      <use href="#face" fill="${skin}"/><use href="#face" fill="url(#shade)"/>
      ${style !== 8 ? `<path d="${hairstyles[style]}" fill="${hair}"/><path d="M95 58Q127 39 156 54" fill="none" stroke="#fff" stroke-width="3" opacity=".12" stroke-linecap="round"/>` : ""}
      ${eye(128 - gap)}${eye(128 + gap)}
      <path d="M128 120L${128 - nose} 137Q127 143 ${128 + nose} 136" fill="none" stroke="#734a47" stroke-width="2" stroke-linecap="round" opacity=".47"/>
      ${facialHair}
      <path d="M${128 - lip} 153Q128 ${153 + smile} ${128 + lip} 153" fill="none" stroke="#733f49" stroke-opacity=".82" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M120 161Q128 164 136 160" fill="none" stroke="#ffe7d4" stroke-opacity=".34" stroke-width="1.4" stroke-linecap="round"/>
      ${freckle}${glasses}
    </g>
    <path d="${collars[jacket]}" fill="url(#jacket)" stroke="#d3daed" stroke-opacity=".32" stroke-width="1.6"/>
  </svg>`
}
