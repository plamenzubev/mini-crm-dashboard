# Mini CRM Dashboard

A demo business dashboard (CRM-style) built to showcase a modern frontend stack:
customer management, KPIs, charts, filtering/sorting/pagination, forms with
validation, i18n, dark mode and accessibility basics.

**Live demo:** https://mini-crm-dashboard-three-liard.vercel.app (any email/password works)

## Why this project

Built as a portfolio piece to demonstrate the kind of UI work involved in
business software (ERP/CRM/BI dashboards, admin panels) — data tables with
filters, dashboards with charts, forms wired to a REST API, and tests.

## Tech stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4**
- **TanStack Query** for data fetching/caching against Next.js Route Handlers
- **TanStack Table** for the sortable, filterable customers table
- **Zustand** (persisted) for UI state: theme and mock auth session
- **React Hook Form + Zod** for form state and validation
- **Recharts** for the dashboard charts
- Custom lightweight **i18n** (English / Bulgarian)
- **Vitest + Testing Library** for unit/component tests, **Playwright** for e2e

## Features

- Mock authentication gate (any email/password works — this is a demo, not a
  real auth system) protecting `/dashboard` and `/customers`
- Dashboard: KPI cards (revenue, active customers, leads, churn) + revenue and
  orders charts
- Customers list: search, status filter, sortable columns, pagination
- Customer detail page with an edit form (validated) that persists via a
  `PATCH` API call
- Light/dark theme toggle, English/Bulgarian language toggle
- Accessible forms (labels, `aria-invalid`, live error/status regions),
  keyboard-dismissible modal, focus-visible outlines

## Data layer

There's no database — customer/order data is generated in-memory
(`src/lib/data.ts`) and served through Next.js Route Handlers
(`src/app/api/**`), which the frontend consumes via `fetch` + TanStack Query.
This keeps the demo free to host while still exercising a real REST
integration from the UI's point of view. Edits persist for the lifetime of
the server process, but reset on a cold start/restart since there's no
database behind it.

## Running locally

```bash
npm install
npm run dev       # http://localhost:3000
npm run test      # Vitest unit/component tests
npm run test:e2e  # Playwright e2e tests (auto-starts the dev server)
npm run build
```

## Deployment

Deployed on [Vercel](https://vercel.com)'s free tier — connect the GitHub repo
and it deploys on every push, no configuration needed beyond the defaults.
