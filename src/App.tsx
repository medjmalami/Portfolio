import { lazy, Suspense } from "react"
import { Routes, Route, Navigate } from "react-router-dom"
import { LanguageRedirect } from "./components/language-redirect"
import { RouteMetadata } from "./components/route-metadata"
import { languages } from "./lib/routes"

const Portfolio = lazy(() => import("./pages/Portfolio"))
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"))

export default function App() {
  return (
    <>
      <RouteMetadata />
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<LanguageRedirect />} />
          {languages.map((language) => (
            <Route key={language} path={`/${language}`} element={<Portfolio />} />
          ))}
          <Route path="/:language/projects/:projectId" element={<ProjectDetail />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </>
  )
}
