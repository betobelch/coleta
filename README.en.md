<div align="center">

# Coleta

**A SaaS for accounting firms to request, receive and organize their clients' monthly documents, without chasing each one on WhatsApp.**

[![Live demo](https://img.shields.io/badge/demo-live-1F4D3A?style=flat-square)](https://any.bittracos.workers.dev/demos/coleta/referencia/)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-149ECA?style=flat-square&logo=react&logoColor=white)
![WCAG AA](https://img.shields.io/badge/contrast-WCAG%20AA-2EA043?style=flat-square)
[![CI](https://github.com/betobelch/coleta/actions/workflows/ci.yml/badge.svg)](https://github.com/betobelch/coleta/actions/workflows/ci.yml)
[![MIT License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)](LICENSE)

[🇧🇷 Português](README.md) · 🇺🇸 English

**[Open the component reference](https://any.bittracos.workers.dev/demos/coleta/referencia/)**

</div>

![Pending-documents map: one row per fictional client, one colored cell per requested document (late, returned, awaiting review, due, no activity, reviewed), the count of resolved items and a status stamp](docs/mapa-de-pendencias.webp)

> **Work in progress, built in stages.** Stage 1 (design system and component reference) is done. The interface is in Brazilian Portuguese. Firms, clients, tax IDs and amounts in the demo are fictional.

## The problem

Every month an accounting firm needs bank statements, invoices, receipts and payroll from each client. Today it
chases them one by one over WhatsApp and email. Files arrive scattered, with random names, sometimes for the wrong
month, and the monthly close slips because someone forgot to send something. Nobody can tell at a glance who has
sent everything and who is holding the month up.

## The solution

Each client gets a list of what to send this month and a link to upload from their phone, with no password to create.
The firm follows everything on a **pending-documents map**: one row per client, one cell per document, with whoever
needs action at the top. Reminders go out on their own, files are renamed and filed by month, and anything that looks
wrong is flagged before review.

The look follows a **"paper office"** concept: warm paper, petrol-blue ink, ledger tables, folder tabs and status
stamps, instead of a generic SaaS dashboard.

### Progress

| Stage | Content | Status |
| --- | --- | --- |
| 1 | Design tokens and component reference page | Done |
| 2 | Authentication, firms, members, clients and data isolation | — |
| 3 | Document lists, templates and automatic monthly periods | — |
| 4 | Client area: secure link, access code, upload with checks | — |
| 5 | Dashboard: pending map, review queue, client record | — |
| 6 | Email and WhatsApp reminders on a configurable schedule | — |
| 7 | OCR, AI classification and flagging of suspicious documents | — |
| 8 | Plans, billing, free trial and admin panel | — |
| 9 | Landing page, demo mode, Docker, deploy and final README | — |

![Client area on a phone: the sentence "3 of 4 November documents left", the document list with stamps, the reason a file was returned, large upload buttons and the same screen in dark mode](docs/area-do-cliente.webp)

## Tech stack

- **Next.js 16** (App Router) and **React 19**, in strict **TypeScript**, in an npm workspaces monorepo.
- **CSS Modules** with variables in `apps/web/src/styles/tokens.css`: colors, type, an 8 px grid, radii and motion.
- **Self-hosted fonts** (`@fontsource`): Newsreader for headings, IBM Plex Sans for the interface and IBM Plex Mono for numbers, dates, tax IDs and file names.
- **Icons** from Phosphor.
- **Tests:** Vitest (unit) and a custom end-to-end script that drives Edge or Chrome over the DevTools Protocol and runs **axe-core**.
- Next stages: Prisma and PostgreSQL, BullMQ and Redis, MinIO and ClamAV, all in Docker Compose.

Decisions:

- The ochre in the brief (#B7832F) is 2.95:1 on the paper color and fails as text. It is kept for borders and marks; stamp text uses #8A5E1A (5.04:1) and the filled map cell #946620.
- CSS Modules with variables instead of Tailwind or a component library: the look is custom and the tokens live in one place.
- Fonts ship with the app, with no dependency on Google Fonts at build time or in the client's browser.
- Dark mode is stored in a cookie, so the server renders the right theme with no flash.
- Client-area items use *container queries*: the layout follows the width of the list itself, not the window.
- No inline styles, so the Content Security Policy can stay strict. The version published on the portfolio runs with `script-src 'self'` and `style-src 'self'`.

## Results

Measured at stage 1:

- **77 unit tests**, including a contrast check of **36 text and background pairs in each theme** (AA: 4.5:1 for text, 3:1 for field borders and map cells).
- **22 checks in a real browser** at 1280, 768 and 375 px, in light and dark themes: no WCAG A/AA violations in axe, no console errors, no horizontal scrolling, tabs that work with the arrow keys and a working theme switch.
- **On every push, GitHub repeats these checks**, along with lint, types and the static version build.

## Running locally

Requires Node 22 or newer.

```bash
npm install
npm run dev          # http://localhost:3200/referencia
```

Checks:

```bash
npm test             # unit tests
npm run lint
npm run typecheck
npm run build && npm start   # in another terminal:
npm run e2e:etapa1           # real browser: 1280/768/375 px, light and dark, axe, console
```

The end-to-end script uses the installed Edge or Chrome and saves screenshots to `docs/capturas/`.

Static version (the one in the portfolio demo, no server):

```bash
npm run exportar:demo        # builds apps/web/out, served at /demos/coleta
```

## Project structure

```
apps/web/              Next.js app (dashboard, client area and landing page)
  src/styles/          tokens.css, base.css
  src/components/ui/   design system components
  src/app/referencia/  component reference page
packages/              database, queues and business rules (from stage 2)
scripts/e2e/           end-to-end browser scripts
scripts/exportar-demo.mjs  static build for the portfolio
```

## License

[MIT](LICENSE)

---

Made by **Roberto Belchior** · [Bit & Traço](https://any.bittracos.workers.dev)
