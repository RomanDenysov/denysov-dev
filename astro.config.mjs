// @ts-check

import sitemap from "@astrojs/sitemap"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "astro/config"

// https://astro.build/config
export default defineConfig({
  site: "https://denysov.dev",
  integrations: [
    sitemap({
      i18n: { defaultLocale: "en", locales: { en: "en", sk: "sk" } },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
})
