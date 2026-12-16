# Verification

Checks completed for this isolated workspace:

- `pnpm dev`: smoke-tested admin on port 3232 and its API; frontend SSR and Next.js product API returned HTTP 200, including frontend access via the machine non-loopback interface.
- `pnpm lint` and `pnpm typecheck`: passed.
- `pnpm test`: 5 contract/filter/aggregation/source-parity/preference tests passed.
- `pnpm build`: Next.js API and TanStack Start Node production output built successfully.
- `pnpm test:http`: 4 tests passed, including SSR HTML, noindex, 404, streaming flush, gateway/API denial, upstream failure and exclusion of server-only configuration from browser bundles.
- `pnpm test:postgres` with a disposable PostgreSQL 17 container: passed. Verified migration repeatability, authenticated reads, parameterized search, overview aggregation, PostgreSQL-backed SSR and source-mismatch denial. The temporary container was stopped after testing.
- `pnpm test:e2e` using system Chromium: 3 browser tests passed, covering hydration, filtering, reload, pagination, persisted theme, mobile navigation/layout, original 48px/216px frame dimensions, compact/horizontal/mixed layouts, customizer reset and quick search. No browser page errors in the main flow.
- `pnpm audit --prod`: no known vulnerabilities reported.
- pnpm 10.33 lockfile-only validation and diff whitespace checks: passed.
- Dashboard screenshot inspected at `test-results/admin-start-dashboard.png` (generated artifact, not committed).

Limitations:

- Full Docker image build could not complete: Corepack could not resolve `registry.npmjs.org` (`EAI_AGAIN`) inside this Cloud build environment. Dockerfile/Compose are supplied; production Node outputs were built and tested directly. No deployment was performed.
- Vite reports a client chunk above its default 500 kB warning threshold (about 798 kB uncompressed). Performance budgets/Core Web Vitals were not measured.
- Existing storefront/CRM/NestJS suites were not run; their source and workspace files were not changed.
- Initial scope is read-only catalog and overview, with gateway protection for database mode. Account login, per-user permissions and CRUD are not implemented.

UI reference: source parity checks compare copied frame/navigation/customizer CSS and preference helpers with normalized SHA-256 fingerprints recorded from the original `crmAdmin` source. The Mac path `/Users/nhan/congdongweb/crmAdmin` is not available to this Cloud session. Business screens remain catalog/overview only; copied shell integrations do not add legacy CRM auth, branches, notifications or order APIs.
