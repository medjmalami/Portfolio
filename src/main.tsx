import React from "react"
import { createRoot, hydrateRoot } from "react-dom/client"
import { BrowserRouter } from "react-router-dom"
import { Analytics } from "@vercel/analytics/react"
import { PortfolioApp } from "./portfolio-app"
import "./index.css"

const root = document.getElementById("root")!
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <PortfolioApp />
      <Analytics />
    </BrowserRouter>
  </React.StrictMode>
)

if (root.hasChildNodes()) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
