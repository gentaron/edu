"use client"

import { ExternalLink } from "lucide-react"
import { tl } from "@/lib/lang"
import { useLang } from "@/lib/use-lang"

const sites = [
  { href: "https://auralis-eternal-light.lovable.app/", name: "AURALIS" },
  { href: "https://e16super.netlify.app/", name: "E16 Portal" },
  { href: "https://eurekaspace.netlify.app/", name: "Eureka Space" },
  { href: "https://laylaland.netlify.app/", name: "Layla Land" },
  { href: "https://irisworlds.netlify.app/", name: "Iris Worlds" },
  { href: "https://game-of-mina.netlify.app/", name: "Game of Mina" },
  { href: "https://orbital-eternity.netlify.app/", name: "Orbital Eternity" },
  { href: "https://katepatton.lovable.app", name: "Kate Patton" },
  { href: "https://lillieardentsuper.lovable.app", name: "Lillie Ardent" },
  { href: "https://ninnyoffenbach.lovable.app", name: "Ninny Offenbach" },
  { href: "https://kate1st.netlify.app/", name: "Kate Claudia" },
]

export function FooterSection() {
  const { lang } = useLang()

  return (
    <footer className="border-t border-edu-border py-8 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <h2 className="mb-3 text-sm font-medium text-edu-text">
          {tl("関連サイト", "Related sites", lang)}
        </h2>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {sites.map(({ href, name }) => (
            <li key={href}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-edu-text-dim hover:text-edu-accent"
              >
                {name}
                <ExternalLink aria-hidden="true" className="size-3" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
