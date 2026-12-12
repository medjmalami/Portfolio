import App from "./App"
import { ThemeProvider } from "./components/theme-provider"
import { LanguageProvider } from "./contexts/language-context"

export function PortfolioApp() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="theme">
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </ThemeProvider>
  )
}
