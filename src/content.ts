import type { ImageMetadata } from "astro"
import consentifyImage from "@/assets/consentify-dev.png"
import kromkaImage from "@/assets/pekaren-kromka.png"
import okfakturaImage from "@/assets/okfaktura.jpg"
import qrPlatbyImage from "@/assets/qr-platby.png"
import stolImage from "@/assets/stol.jpg"

export const locales = ["en", "sk"] as const
export type Locale = (typeof locales)[number]

export const siteUrl = "https://denysov.dev"
export const localePath: Record<Locale, string> = { en: "/", sk: "/sk/" }

type Localized = Record<Locale, string>

export interface WorkItem {
  title: string
  year: string
  description: Localized
  technologies: string[]
  href?: string
  image?: ImageMetadata
  event: string
}

export interface Section {
  id: string
  title: Localized
  items: WorkItem[]
}

export const sections: Section[] = [
  {
    id: "products",
    title: { en: "Products", sk: "Produkty" },
    items: [
      {
        title: "STOL",
        year: "2026",
        description: {
          en: "Table and event bookings for cafés and small restaurants. Live staff board, Stripe Connect payments, and an MCP server to run a venue from Claude or ChatGPT.",
          sk: "Rezervácie stolov a podujatí pre kaviarne a malé reštaurácie. Prehľad rezervácií v reálnom čase pre personál, platby cez Stripe Connect a MCP server na správu podniku cez Claude alebo ChatGPT.",
        },
        technologies: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "Stripe", "MCP"],
        href: "https://heystol.com",
        image: stolImage,
        event: "stol_link",
      },
      {
        title: "okfaktura",
        year: "2026",
        description: {
          en: "Monthly invoicing for Slovak firms and their contractors: report the month, approve, issue PDF and Peppol UBL invoices. Built at Ergodic.",
          sk: "Mesačná fakturácia pre slovenské firmy a ich dodávateľov: výkaz, schválenie, faktúry v PDF a Peppol UBL. Vyvinuté v spoločnosti Ergodic.",
        },
        technologies: ["React", "TanStack Router", "Hono", "oRPC", "PostgreSQL", "Astro"],
        href: "https://okfaktura.sk",
        image: okfakturaImage,
        event: "okfaktura_link",
      },
      {
        title: "Consentify",
        year: "2026",
        description: {
          en: "Cookie consent management for EU businesses, built on the open-source SDK below.",
          sk: "Správa súhlasov s cookies pre firmy v EÚ, postavená na open-source SDK uvedenom nižšie.",
        },
        technologies: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle ORM", "Turborepo"],
        href: "https://consentify.dev",
        image: consentifyImage,
        event: "consentify_link",
      },
      {
        title: "QR Platby",
        year: "2025",
        description: {
          en: "Free payment QR generator: PAY by square, Czech QR Platba and SEPA EPC. Public REST API and an MCP server.",
          sk: "Bezplatný generátor platobných QR kódov: PAY by square, česká QR Platba a SEPA EPC. Verejné REST API a MCP server.",
        },
        technologies: ["Next.js", "TypeScript", "Vercel"],
        href: "https://qr-platby.com",
        image: qrPlatbyImage,
        event: "qr_platby_link",
      },
    ],
  },
  {
    id: "clients",
    title: { en: "Client work", sk: "Pre klientov" },
    items: [
      {
        title: "Zwicker",
        year: "2026",
        description: {
          en: "Restaurant and boutique guesthouse site with a multilingual CMS. First venue live on STOL.",
          sk: "Web reštaurácie a butikového penziónu s viacjazyčným CMS. Prvý podnik, ktorý používa STOL.",
        },
        technologies: ["Next.js", "TypeScript", "Payload CMS", "PostgreSQL"],
        href: "https://www.zwicker.sk",
        event: "zwicker_link",
      },
      {
        title: "Pekáreň Kromka",
        year: "2024",
        description: {
          en: "Artisan bakery e-commerce with a custom CRM and ERP integration.",
          sk: "E-shop remeselnej pekárne s vlastným CRM a napojením na ERP.",
        },
        technologies: ["Next.js", "TypeScript", "Drizzle ORM", "PostgreSQL"],
        href: "https://www.pekarenkromka.sk",
        image: kromkaImage,
        event: "pekaren_kromka_link",
      },
    ],
  },
  {
    id: "open-source",
    title: { en: "Open source", sk: "Open source" },
    items: [
      {
        title: "shipcut",
        year: "2026",
        description: {
          en: "CLI that records screenshots and short clips of an app's real flows in headless Chromium, for changelogs and pull requests.",
          sk: "CLI, ktoré nahráva screenshoty a krátke klipy reálnych scenárov aplikácie v headless Chromiu pre changelogy a pull requesty.",
        },
        technologies: ["TypeScript", "Playwright", "ffmpeg"],
        href: "https://github.com/shipcut/shipcut",
        event: "shipcut_link",
      },
      {
        title: "Consentify SDK",
        year: "2025",
        description: {
          en: "SSR-safe consent SDK for React and vanilla JS. Zero dependencies, under 5 kB gzipped. On npm as @consentify/core.",
          sk: "SDK na správu súhlasov, bezpečné pre SSR, pre React aj čistý JS. Bez závislostí, pod 5 kB (gzip). Na npm ako @consentify/core.",
        },
        technologies: ["TypeScript"],
        href: "https://github.com/consentify/consentify",
        event: "consentify_sdk_link",
      },
    ],
  },
]

export const copy = {
  en: {
    title: "Roman Denysov - Software engineer building products for Slovak businesses",
    description:
      "Software engineer and managing director of Ergodic s.r.o. in Prešov, Slovakia. Booking, invoicing and payment products for Slovak businesses, built with React, React Native and Next.js.",
    location: "Prešov, Slovakia",
    role: "Software engineer, managing director of",
    lead: "I build software for Slovak small businesses: bookings, invoicing, payments and cookie consent. React, React Native and Next.js, from database to UI.",
    current: "Day job: React Native for a Fortune 500 industrial manufacturer, through localhost s.r.o.",
    available: "Open to web and mobile projects for Slovak and EU businesses.",
    reach: "Write via",
    email: "email",
    or: "or",
    switchLabel: "Slovensky",
  },
  sk: {
    title: "Roman Denysov - Vývoj softvéru pre slovenské firmy",
    description:
      "Softvérový inžinier a konateľ Ergodic s.r.o. v Prešove. Rezervácie, fakturácia a platby pre slovenské firmy, postavené na React, React Native a Next.js.",
    location: "Prešov, Slovensko",
    role: "Softvérový inžinier, konateľ",
    lead: "Vyvíjam softvér pre malé slovenské firmy: rezervácie, fakturáciu, platby a súhlasy s cookies. React, React Native a Next.js, od databázy po UI.",
    current: "Hlavná práca: React Native pre priemyselného výrobcu z rebríčka Fortune 500, cez localhost s.r.o.",
    available: "Beriem webové a mobilné projekty pre firmy na Slovensku a v EÚ.",
    reach: "Napíšte mi",
    email: "e-mailom",
    or: "alebo cez",
    switchLabel: "English",
  },
} satisfies Record<Locale, Record<string, string>>
