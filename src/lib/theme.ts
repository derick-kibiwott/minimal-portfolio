export type Theme = "light" | "dark" | "system"

const KEY = "theme"
const QUERY = "(prefers-color-scheme: dark)"

const listeners = new Set<() => void>()

// used when localStorage is blocked
let memory: Theme | null = null

export function getStoredTheme(): Theme {
  if (memory) return memory
  try {
    const value = localStorage.getItem(KEY)
    if (value === "light" || value === "dark") return value
  } catch {}
  return "system"
}

export function storeTheme(theme: Theme) {
  memory = theme
  try {
    localStorage.setItem(KEY, theme)
  } catch {}
  listeners.forEach((listener) => listener())
}

export function isDark(theme: Theme) {
  return theme === "dark" || (theme === "system" && matchMedia(QUERY).matches)
}

export function applyDarkClass(dark: boolean) {
  const root = document.documentElement
  root.classList.toggle("dark", dark)
  root.style.colorScheme = dark ? "dark" : "light"
}

/** Calls the listener on changes, and keeps the page in sync with the OS and other tabs */
export function subscribeTheme(listener: () => void) {
  const media = matchMedia(QUERY)
  const sync = () => applyDarkClass(isDark(getStoredTheme()))
  const onStorage = (event: StorageEvent) => {
    if (event.key !== KEY && event.key !== null) return
    memory = null
    sync()
    listener()
  }

  listeners.add(listener)
  media.addEventListener("change", sync)
  window.addEventListener("storage", onStorage)

  return () => {
    listeners.delete(listener)
    media.removeEventListener("change", sync)
    window.removeEventListener("storage", onStorage)
  }
}

/** Runs in <head> before the first paint, so there is no flash */
export const themeScript = `(function(){var t;try{t=localStorage.getItem("${KEY}")}catch(e){}var d=t==="dark"||(t!=="light"&&matchMedia("${QUERY}").matches);var r=document.documentElement;r.classList.toggle("dark",d);r.style.colorScheme=d?"dark":"light"})()`
