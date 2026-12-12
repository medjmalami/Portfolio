"use client"

import { createContext, useContext, useEffect, type ReactNode } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { isLanguage, type Language } from "../lib/routes"

type LanguageContextType = {
  language: Language
  setLanguage: (language: Language) => void
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const { pathname, search, hash } = useLocation()
  const navigate = useNavigate()
  const pathLanguage = pathname.split("/")[1]
  const language = isLanguage(pathLanguage) ? pathLanguage : "en"

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr"
    document.body.classList.toggle("rtl", language === "ar")

    if (isLanguage(pathLanguage)) {
      try {
        localStorage.setItem("language", language)
      } catch {
        // Navigation still works when browser storage is disabled.
      }
    }
  }, [language, pathLanguage])

  const setLanguage = (newLanguage: Language) => {
    if (newLanguage === language) return
    const pathWithoutLanguage = pathname.replace(/^\/(en|fr|ar)(?=\/|$)/, "")
    navigate(`/${newLanguage}${pathWithoutLanguage}${search}${hash}`, { replace: true })
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error("useLanguage must be used within a LanguageProvider")
  return context
}
