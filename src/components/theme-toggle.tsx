"use client"

import { useRef } from "react"
import { flushSync } from "react-dom"
import { LaptopMinimal, Moon, Sun } from "lucide-react"

import { Button } from "./ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu"
import {
  applyDarkClass,
  isDark,
  storeTheme,
  type Theme,
} from "@/lib/theme"
import { useTheme } from "@/hooks/use-theme"

export function ThemeToggle() {
  const pending = useRef<Theme | null>(null)

  const theme = useTheme()

  function applyTheme(next: Theme) {
    const root = document.documentElement
    const dark = isDark(next)
    const update = () => {
      // re-render now, so the new icon is part of the reveal
      flushSync(() => storeTheme(next))
      applyDarkClass(dark)
    }

    const anchor = document.getElementById("theme-anchor")

    // no animation if unsupported, unwanted, or nothing visibly changes
    if (
      !anchor ||
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      dark === root.classList.contains("dark")
    ) {
      update()
      return
    }

    const { left, top, width, height } = anchor.getBoundingClientRect()
    const x = left + width / 2
    const y = top + height / 2
    // distance to the farthest corner
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    )

    root.classList.add("theme-transition")
    const transition = document.startViewTransition(update)

    transition.ready.then(() => {
      root.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 500,
          easing: "ease-in-out",
          pseudoElement: "::view-transition-new(root)",
        }
      )
    })
    // a newer transition can skip this one; the theme is still applied
    .catch(() => {})

    transition.finished.finally(() => root.classList.remove("theme-transition"))
  }

  const renderIcon = (value: Theme) =>
    value === "light" ? <Sun /> : value === "dark" ? <Moon /> : <LaptopMinimal />

  return (
    <DropdownMenu
      // wait until the menu is gone, so it isn't caught in the snapshot
      onOpenChangeComplete={(open) => {
        if (!open && pending.current) {
          applyTheme(pending.current)
          pending.current = null
        }
      }}
    >
      <DropdownMenuTrigger
        id="theme-anchor"
        render={<Button size="icon-lg" variant="outline" />}
      >
        {renderIcon(theme)}
        <span className="sr-only">{theme} theme</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => (pending.current = "light")}>
          {renderIcon("light")} Light
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => (pending.current = "dark")}>
          {renderIcon("dark")} Dark
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => (pending.current = "system")}>
          {renderIcon("system")} System
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
