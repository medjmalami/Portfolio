import { PassThrough } from "node:stream"
import { renderToPipeableStream } from "react-dom/server"
import { StaticRouter } from "react-router-dom"
import { PortfolioApp } from "./portfolio-app"
import { getProjectRoute, languages, projectPath } from "./lib/routes"
import { projects } from "./data/projects"

export const loadPageMetadata = () => import("./lib/seo")
export { siteOrigin } from "./lib/identity"

export const indexablePaths = languages.flatMap((language) => [
  `/${language}`,
  ...projects.filter((project) => getProjectRoute(project.id))
    .map((project) => projectPath(language, project.id)),
])

export function renderPage(pathname: string) {
  return new Promise<string>((resolve, reject) => {
    const output = new PassThrough()
    let html = ""

    output.setEncoding("utf8")
    output.on("data", (chunk: string) => { html += chunk })
    output.on("end", () => resolve(html))
    output.on("error", reject)

    const { pipe } = renderToPipeableStream(
      <StaticRouter location={pathname}>
        <PortfolioApp />
      </StaticRouter>,
      {
        onAllReady() { pipe(output) },
        onError: reject,
      },
    )
  })
}
