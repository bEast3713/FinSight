# FinSight

AI-powered financial analysis dashboard for understanding a company's financial health at a glance.

**Live demo:** https://fin-sight-gold-two.vercel.app

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwind-css)
![Google Gemini](https://img.shields.io/badge/AI-Google_Gemini-blue?logo=google)

## Features

- **Multi-company dashboard** — search and switch between major companies to view tailored financial data.
- **AI financial analyst** — a context-aware Gemini chat (`/api/chat`) that answers questions about the selected company's revenue trends, margins, and stock performance.
- **Financial forecasting** — linear-regression projections of revenue and net income for the next two years (`src/lib/regression.ts`).
- **Health score** — a computed 0–100 score from revenue growth (5-year CAGR), profit margin, debt-to-income, stock momentum, and EPS growth, with a per-component breakdown (`src/lib/healthScore.ts`).
- **Charts** — interactive Recharts visualisations: revenue vs net income, growth trends, and stock-price history, using Yahoo Finance data (`yahoo-finance2`).
- **News feed** — latest headlines relevant to the selected company.

## Tech stack

- **Framework:** Next.js 16 (App Router) · React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4 (`@tailwindcss/typography`)
- **Charts:** Recharts
- **AI:** Google Gemini API (direct REST call from the `/api/chat` route)
- **Data:** `yahoo-finance2`
- **Markdown:** `react-markdown`
- **Deployment:** Vercel

## Getting started

```bash
git clone https://github.com/bEast3713/FinSight.git
cd FinSight
npm install
```

Create `.env.local` with your Gemini key:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

Then run the dev server:

```bash
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm test` | Unit tests (Node test runner) |

## Project structure

- `src/app` — App Router pages and API routes (`/api/chat` Gemini integration)
- `src/components` — dashboard UI (metric cards, charts, chat panel, health score, news)
- `src/lib` — regression, health-score, formatting, company data, Yahoo Finance access
- `src/types` — shared TypeScript types
- `tests` — unit tests for the regression and formatting logic

## CI

GitHub Actions (`.github/workflows/ci.yml`) runs lint, tests, and a production build on every push and pull request.

Built by [Shubh Bansal](https://github.com/bEast3713).
