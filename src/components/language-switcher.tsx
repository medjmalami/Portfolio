"use client"

import { useLanguage } from "@/contexts/language-context"
import { Button } from "./ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu"
import { Languages } from "lucide-react"
import { useTranslations } from "@/hooks/use-translations"

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()
  const { t } = useTranslations()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon">
          <Languages aria-hidden="true" className="h-[1.2rem] w-[1.2rem]" />
          <span className="sr-only">{t("language.toggle")}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={8} className="z-50">
        <DropdownMenuItem onClick={() => setLanguage("en")} aria-pressed={language === "en"} className={language === "en" ? "bg-accent" : ""}>
          {t("language.en")}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setLanguage("fr")} aria-pressed={language === "fr"} className={language === "fr" ? "bg-accent" : ""}>
          {t("language.fr")}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setLanguage("ar")} aria-pressed={language === "ar"} className={language === "ar" ? "bg-accent" : ""}>
          {t("language.ar")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
