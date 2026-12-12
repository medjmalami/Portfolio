import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises"
import { dirname, resolve } from "node:path"
import { pathToFileURL } from "node:url"
import { build } from "vite"

const dist = resolve("dist")
const server = await mkdtemp(resolve(".prerender-"))

try {
  await build({ build: { manifest: true } })
  await build({
    build: {
      ssr: "src/prerender.tsx",
      outDir: server,
      copyPublicDir: false,
      rollupOptions: { output: { entryFileNames: "prerender.mjs" } },
    },
  })

  const { indexablePaths, loadPageMetadata, renderPage, siteOrigin } =
    await import(pathToFileURL(resolve(server, "prerender.mjs")).href)
  const { escapeHtml, getPageMetadata } = await loadPageMetadata()
  const template = await readFile(resolve(dist, "index.html"), "utf8")
  const manifest = JSON.parse(await readFile(resolve(dist, ".vite/manifest.json"), "utf8"))

  function pagePreloads(entry, visited = new Set()) {
    if (visited.has(entry)) return []
    visited.add(entry)
    const { file, imports = [] } = manifest[entry]
    return [`<link rel="modulepreload" href="/${file}">`, ...imports.flatMap((chunk) => pagePreloads(chunk, visited))]
  }

  for (const pathname of ["/", ...indexablePaths]) {
    const { head, language } = getPageMetadata(pathname)
    const html = await renderPage(pathname)
    const file = resolve(dist, pathname === "/" ? "index.html" : `.${pathname}.html`)
    const alternate = pathname === "/" ? '<noscript><meta http-equiv="refresh" content="0; url=/en"></noscript>' : ""
    const pageEntry = pathname.includes("/projects/") ? "src/pages/ProjectDetail.tsx" : "src/pages/Portfolio.tsx"
    const preload = pathname === "/" ? "" : pagePreloads(pageEntry).join("\n    ")

    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, template
      .replace('lang="en" dir="ltr"', `lang="${language}" dir="${language === "ar" ? "rtl" : "ltr"}"`)
      .replace("<body>", language === "ar" ? '<body class="rtl">' : "<body>")
      .replace("<!--page-head-->", () => [head, preload, alternate].join("\n    "))
      .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`))
  }

  const sitemap = indexablePaths.map((pathname) => {
    const { canonical, alternates } = getPageMetadata(pathname)
    const links = alternates.map(({ locale, url }) =>
      `    <xhtml:link rel="alternate" hreflang="${locale}" href="${escapeHtml(url)}" />`)
    return ["  <url>", `    <loc>${escapeHtml(canonical)}</loc>`, ...links, "  </url>"].join("\n")
  })

  await writeFile(resolve(dist, "sitemap.xml"), [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...sitemap,
    "</urlset>",
    "",
  ].join("\n"))
  await writeFile(resolve(dist, "robots.txt"), [
    "User-agent: *",
    "Allow: /",
    "",
    "# Search crawlers including Googlebot, OAI-SearchBot, and PerplexityBot are allowed.",
    "# Training and grounding controls such as GPTBot and Google-Extended retain default access.",
    `Sitemap: ${siteOrigin}/sitemap.xml`,
    "",
  ].join("\n"))
  await rm(resolve(dist, ".vite"), { recursive: true, force: true })
} finally {
  await rm(server, { recursive: true, force: true })
}
