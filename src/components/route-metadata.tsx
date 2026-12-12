import { useEffect } from "react"
import { useLocation } from "react-router-dom"

export function RouteMetadata() {
  const { pathname } = useLocation()

  useEffect(() => {
    if (document.querySelector("title[data-page-head]")?.getAttribute("data-page-head") === pathname) return
    let current = true
    void import("../lib/seo").then(({ getPageMetadata }) => {
      if (!current) return
      const { head } = getPageMetadata(pathname)
      const template = document.createElement("template")
      template.innerHTML = head
      document.head.querySelectorAll("[data-page-head]").forEach((node) => node.remove())
      document.head.append(template.content)
    })
    return () => { current = false }
  }, [pathname])

  return null
}
