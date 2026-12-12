"use client"

import { useTheme } from "./theme-provider"
import { Button } from "./ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu"
import { Moon, Sun, Monitor } from "lucide-react"
import { useTranslations } from "@/hooks/use-translations"
import { useEffect, useState } from "react"

export function ThemeSwitcher() {
  const { setTheme, theme } = useTheme()
  const { t } = useTranslations()
  const [mounted, setMounted] = useState(false)

  // Only show the theme switcher after mounting to prevent hydration mismatch
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <Button variant="outline" size="icon" aria-label={t("theme.toggle")} disabled>
        <Sun aria-hidden="true" className="h-[1.2rem] w-[1.2rem]" />
      </Button>
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon">
          <Sun aria-hidden="true" className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon aria-hidden="true" className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">{t("theme.toggle")}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={8} className="z-50">
        <DropdownMenuItem onClick={() => setTheme("light")} aria-pressed={theme === "light"} className={theme === "light" ? "bg-accent" : ""}>
          <Sun aria-hidden="true" className="mr-2 h-4 w-4" />
          {t("theme.light")}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")} aria-pressed={theme === "dark"} className={theme === "dark" ? "bg-accent" : ""}>
          <Moon aria-hidden="true" className="mr-2 h-4 w-4" />
          {t("theme.dark")}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("system")} aria-pressed={theme === "system"} className={theme === "system" ? "bg-accent" : ""}>
          <Monitor aria-hidden="true" className="mr-2 h-4 w-4" />
          {t("theme.system")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
