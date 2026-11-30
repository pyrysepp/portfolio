import { defineConfig } from "astro/config"
import react from "@astrojs/react"

// Served from https://pyrysepp.github.io/portfolio (GitHub Pages project site)
export default defineConfig({
  site: "https://pyrysepp.github.io",
  base: "/portfolio",
  integrations: [react()],
})
