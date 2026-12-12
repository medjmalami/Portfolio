"use client"
import { useCallback, useEffect, useState, type MouseEvent } from "react"

const sectionIds = ["about", "skills", "experience", "projects", "certificates", "contact"]

export function followSectionLink(
  event: MouseEvent<HTMLAnchorElement>,
  sectionId: string,
  scrollToSection: (section: string) => void,
) {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
  event.preventDefault()
  if (event.detail === 0) document.getElementById(sectionId)?.focus({ preventScroll: true })
  scrollToSection(sectionId)
}

export function useScroll() {
  const [activeSection, setActiveSection] = useState("")

  const scrollToSection = useCallback((sectionId: string) => {
    const section = document.getElementById(sectionId)
    if (!section || !sectionIds.includes(sectionId)) return

    setActiveSection(sectionId)
    window.scrollTo({
      top: section.offsetTop - 80,
      behavior: "smooth",
    })
  }, [])

  useEffect(() => {
    const sections = sectionIds.map((id) => document.getElementById(id))
    let frame = 0

    const updateActiveSection = () => {
      frame = 0
      const scrollPosition = window.scrollY + 100
      const active = sections.find((element) => element
        && scrollPosition >= element.offsetTop
        && scrollPosition < element.offsetTop + element.offsetHeight)

      if (active) setActiveSection(active.id)
    }

    const handleScroll = () => {
      if (!frame) frame = requestAnimationFrame(updateActiveSection)
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    updateActiveSection()
    return () => {
      window.removeEventListener("scroll", handleScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return { activeSection, scrollToSection }
}
