"use client"

import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react"
import type { Lang } from "./lang"

const storageKey = "edu-lang"
const listeners = new Set<() => void>()
let memoryLang: Lang = "ja"

const LangContext = createContext<{ lang: Lang; setLang: (lang: Lang) => void }>({
  lang: "ja",
  setLang: () => {},
})

function getServerLang(): Lang {
  return "ja"
}

function getSavedLang(): Lang {
  try {
    const saved = window.localStorage.getItem(storageKey)
    return saved === "en" || saved === "ja" ? saved : memoryLang
  } catch {
    return memoryLang
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener)

  function onStorage(event: StorageEvent) {
    if (event.key === storageKey || event.key === null) listener()
  }

  window.addEventListener("storage", onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener("storage", onStorage)
  }
}

function setLang(lang: Lang) {
  memoryLang = lang
  try {
    window.localStorage.setItem(storageKey, lang)
  } catch {
    // Language switching still works for the current session.
  }
  listeners.forEach((listener) => listener())
}

export function LangProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSavedLang, getServerLang)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>
}

export function useLang() {
  return useContext(LangContext)
}
