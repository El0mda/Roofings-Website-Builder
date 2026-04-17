# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### Roofing Hub Zimbabwe (artifacts/roofing-hub)
- **Type**: React + Vite (frontend-only, no backend)
- **Preview path**: `/`
- **Description**: Conversion-focused website for Roofing Hub Zimbabwe Pvt Ltd
- **Pages**: Home, About, Products, Pricing, Gallery, Contact
- **Theme**: Dark navy + orange + grey industrial palette, Oswald/Inter fonts
- **Features**: Floating WhatsApp button, Get Quote dialog, click-to-call, testimonials, inquiry form, Google Maps embed
- **Phone**: +263 717 171 044 / +263 788 905 660
- **Location**: Graniteside, Harare, Zimbabwe

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
