# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is the **integrations/makeswift branch** of Catalyst - BigCommerce's composable headless commerce framework built with Next.js 15, React 19, and integrated with Makeswift for visual editing. The project uses a monorepo structure managed with pnpm workspaces and Turbo.

## Key Commands

```bash
# Development
pnpm dev                    # Start development server with env vars from .env.local

# Build & Production
pnpm build                  # Build all packages and the Next.js app
pnpm build:analyze          # Build with bundle analyzer (core only)
pnpm start                  # Start production server (core only)

# Code Quality
pnpm lint                   # Run ESLint across all packages
pnpm typecheck              # TypeScript type checking across all packages

# Testing (run from core/ directory)
pnpm playwright test                           # Run all Playwright tests
pnpm playwright test path/to/test.spec.ts     # Run specific test file
pnpm playwright test -g "test name"           # Run specific test

# GraphQL Generation (core only)
npm run generate            # Generate GraphQL types (runs automatically with dev/build)
```

## Architecture & Structure

### Monorepo Layout
- **`/core`** - Main Next.js application with Makeswift integration
  - `/app` - Next.js App Router pages using file-based routing
  - `/components` - React components library
  - `/lib` - Utilities and integrations
  - `/lib/makeswift` - Makeswift visual editor integration
  - `/middlewares` - Next.js middleware functions
  - `/tests` - Playwright E2E tests

- **`/packages`** - Shared packages
  - `/client` - BigCommerce GraphQL client (`@bigcommerce/catalyst-client`)
  - `/cli` - Catalyst CLI tools
  - `/create-catalyst` - Project scaffolding
  - `/eslint-config-catalyst` - Shared ESLint configuration

### Key Technologies
- **Framework**: Next.js 15 with App Router
- **Visual Editor**: Makeswift runtime integration
- **API**: BigCommerce GraphQL Storefront API via gql.tada
- **Styling**: Tailwind CSS with Radix UI components
- **State Management**: SWR for data fetching, nuqs for URL state
- **Authentication**: NextAuth.js with BigCommerce provider
- **Testing**: Playwright for E2E tests
- **Package Manager**: pnpm with Turbo for monorepo builds

### Makeswift Integration
The Makeswift integration allows visual editing of pages and components:
- Pages can be created/edited in Makeswift and rendered via `[...rest]/page.tsx`
- Custom components registered in `/lib/makeswift/components/`
- Slots allow embedding Makeswift content in existing pages
- Runtime configuration in `/lib/makeswift/runtime.ts`

### Environment Configuration
- `.env.local` - Main development environment variables
- `.env.test.local` - Test-specific overrides (merges with .env.local)
- Required vars include BigCommerce store hash, channel ID, API tokens, and Makeswift site API key

### GraphQL Development
The project uses gql.tada for type-safe GraphQL:
- Queries/mutations defined inline with full type inference
- Types generated from BigCommerce GraphQL schema
- Run `npm run generate` in core/ to update types after schema changes

### Testing Strategy
- Playwright tests in `core/tests/` for E2E testing
- Tests can run against local build or live deployment
- Configure test environment in `.env.test.local`
- Use `PLAYWRIGHT_TEST_BASE_URL` for testing deployed sites