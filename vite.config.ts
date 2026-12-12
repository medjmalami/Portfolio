import react from "@vitejs/plugin-react"
import path from "path"
import { defineConfig } from "vite"

// https://vitejs.dev/config/
export default defineConfig(({ isPreview }) => ({
  server: {
    allowedHosts: [".vercel.run"],
  },
  build: {
    // Preserve the original Vite browser targets across the toolchain upgrade.
    target: ["es2020", "edge88", "firefox78", "chrome87", "safari14"],
  },
  appType: isPreview ? "mpa" : "spa",
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}))
