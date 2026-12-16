# Cộng Đồng Admin Start

## Objective and scope

An isolated admin application in `admin-start/`, using the CRM's Google Sans font, logo, blue accent, compact sidebar and white panel layout. User authorized starting the proposed TanStack Start frontend + Next.js API + PostgreSQL approach. Initial scope: dashboard and searchable, paginated product list, read-only. The existing homestay frontend stays unchanged; this workspace includes only the new admin app and its API.

## Architecture

- TanStack Start / file-based TanStack Router with full-document SSR, validated URL state, loaders and typed server functions.
- Dashboard: full SSR for summary, deferred Promise + Suspense/Await for streamed activity.
- Products: full SSR for list and search. Preferences: client-only SSR mode for browser theme controls.
- Next.js App Router supplies an internal read-only API. Shared Zod contracts validate requests and responses. Server functions are the only frontend API boundary; API credentials never reach browser code.
- Node 24 deployment using Nitro node-server adapter, Next standalone and PostgreSQL. Runtime changes belong in deployment configuration.
- Explicit demo mode by default, labeled and noindex. Database mode requires a URL and a shared internal API token. No fabricated auth or write confirmations. No production access to existing business data.

## Commands (from this directory)

`pnpm install`, `pnpm dev`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`.

## Structure and style

`app/src/routes` composes UI and loaders; `app/src/components` holds UI, `app/src/server` contains server-only API client. `api/src/lib` holds server-only persistence; `contracts/src` contains Zod schemas; `test` contains checks outside source folders.
Use TypeScript, Mantine supported props, layout-only CSS, semicolons and double quotes, matching the CRM. Example: `const search = productSearchSchema.parse(input);`.

## Ordered tasks and acceptance checks

1. Set up isolated pnpm workspace and Start document/router. Verify app builds and SSR sends an h1 and noindex metadata.
2. Define contracts and read-only Next.js API with explicit demo/database sources. Verify input parsing, pagination and authenticated access. Migrations are explicit and never run at application startup.
3. Add dashboard and product templates using CRM visual assets, typed server functions and streaming. Verify search/pagination URLs, direct reload, empty/error/404 states and mobile layout.
4. Add browser preferences with SSR disabled only for that route. Verify local storage use is absent from server rendering.
5. Supply Node/Docker configuration and instructions. Run lint, typecheck, tests, production builds and HTTP assertions. Report checks that require unavailable services.

## Boundaries

Always validate external input, label demo data and use noindex; keep secrets server-only. No real credentials, deployment, destructive migrations or rewrites of the original apps. Database schema is isolated under `admin_start`; the explicit migration creates only this new schema and read-only catalog storage.

## UI correction requested by the user
Replace the independently designed Mantine AppShell with the actual CRM TemplateFrame, preference provider, customizer, navigation CSS, PageHeader, StatRow and SectionCard. Preserve the original 48px/216px desktop geometry, compact/horizontal/mixed layouts, palettes, density and mobile drawer. Adapt only Next routing/i18n and account-dependent integrations. Keep the existing inventory data scope and Start SSR/server boundaries. Verify copied CSS parity, measured layout, customizer interactions and browser screenshots. The original crmAdmin UI was verified from its checkout; normalized source fingerprints are stored in test/fixtures/crm-ui-source.json so this repository has no dependency on a neighboring crmAdmin folder.
