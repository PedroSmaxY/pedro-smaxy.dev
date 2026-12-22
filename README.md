<div align="center">

<img src="./public/finai-dashboard.png" alt="FinAI Dashboard" width="100%" />

# pedro-smaxy.dev

**My personal portfolio, built with Next.js, TypeScript, Tailwind CSS, and GSAP.**

[![Live](https://img.shields.io/badge/Live-pedro--smaxy--dev.vercel.app-FF4D00?style=flat-square&logo=vercel&logoColor=white)](https://pedro-smaxy-dev.vercel.app/en)
[![Next.js](https://img.shields.io/badge/Next.js-16.4.6-0A0B0D?style=flat-square&logo=nextdotjs)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3-0A0B0D?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-0A0B0D?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-EDEAE2?style=flat-square)](./LICENSE)

[English](https://pedro-smaxy-dev.vercel.app/en) · [Português](https://pedro-smaxy-dev.vercel.app/pt-BR) · [GitHub](https://github.com/PedroSmaxY) · [LinkedIn](https://www.linkedin.com/in/pedrohenriquenv/)

</div>

---

## About this site

I'm Pedro Novais, a developer in Brazil in the final stretch of a Computer Science degree. This bilingual site is a showcase of things I've built: ABNT Copilot MCP, FinAI Dashboard (co-built with Deborah Goulart), FURIA CS2 FanBot, an insurance workflow automation, and a Rust Solar System simulator.

## Highlights

- **Bilingual i18n (`next-intl`):** Portuguese and English copy and metadata.
- **Project showcase:** Real screenshots where available, plus interactive SVG schematics.
- **Canvas work:** A custom black hole simulation and pointer-reactive dot grid, with `prefers-reduced-motion` support.
- **Motion:** GSAP ScrollTrigger choreography scoped via `gsap.matchMedia()`.

## Project structure

```text
app/[locale]/       # App Router layout, metadata, and page
components/         # Canvas, schematics, and page sections
i18n/               # next-intl routing and request config
lib/                # Portfolio config and motion helpers
messages/           # pt-BR.json and en.json copy
public/             # Project screenshots and site assets
```

## Local development

```bash
pnpm install
pnpm dev
pnpm lint && pnpm build
```
