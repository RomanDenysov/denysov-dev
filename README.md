# denysov.dev

Personal site of Roman Denysov. One page in English (`/`) and Slovak (`/sk/`), built with Astro and Tailwind CSS, deployed as a static site on Vercel.

## Develop

```bash
pnpm install
pnpm dev
```

`pnpm build` writes the static site and `sitemap-index.xml` to `dist/`. `pnpm typecheck` and `pnpm lint` run the checks.

## Where things live

- `src/content.ts`: all copy and the project list, in both languages. Add a project here.
- `src/components/home.astro`: the page, shared by both locales.
- `src/layouts/main.astro`: head, SEO tags, JSON-LD, footer.
- `src/scripts/tracking.ts`: Vercel Analytics custom events (`data-event` clicks, engaged visits, section views, preview hovers, email copies).
