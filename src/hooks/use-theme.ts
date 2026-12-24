"use client"

import { useSyncExternalStore } from "react"

import { getStoredTheme, subscribeTheme, type Theme } from "@/lib/theme"

/** The chosen theme. The server can't know it, so it renders "system" first. */
export function useTheme() {
  return useSyncExternalStore<Theme>(
    subscribeTheme,
    getStoredTheme,
    () => "system"
  )
}
