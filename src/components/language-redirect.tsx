"use client"

import { useEffect } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { isLanguage } from "../lib/routes"

export function LanguageRedirect() {
  const navigate = useNavigate()
  const { search, hash } = useLocation()

  useEffect(() => {
    let savedLanguage: string | null = null
    try {
      savedLanguage = localStorage.getItem("language")
    } catch {
      // Browser language remains available without storage.
    }
    const browserLanguage = navigator.language.split("-")[0]
    const language = savedLanguage && isLanguage(savedLanguage)
      ? savedLanguage
      : isLanguage(browserLanguage) ? browserLanguage : "en"

    navigate(`/${language}${search}${hash}`, { replace: true })
  }, [navigate, search, hash])

  // Brief loading state while redirecting
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="animate-pulse text-muted-foreground">Loading...</div>
    </div>
  )
}
