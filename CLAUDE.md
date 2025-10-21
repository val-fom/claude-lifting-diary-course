# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## ⚠️ CRITICAL: Documentation-First Development

**BEFORE generating ANY code, you MUST first consult the relevant documentation in the `/docs` directory.**

The `/docs` directory contains critical coding standards and guidelines that must be followed for all code generation:

- **UI Development**: See `/docs/ui.md` for mandatory UI component standards (shadcn/ui only, date formatting rules)
- **[Future docs]**: Additional standards will be documented here as the project grows

### Workflow for Code Generation:

1. **READ** the relevant documentation file(s) in `/docs` for the feature you're working on
2. **UNDERSTAND** and internalize the standards and requirements
3. **GENERATE** code that strictly adheres to those standards
4. **VERIFY** your code follows all documented guidelines before presenting it

**Failure to follow documentation standards will result in code that must be rewritten.**

## Project Overview

This is a Next.js 15 application with TypeScript, designed as a lifting diary course project. The project uses the App Router architecture and is built with modern tooling including Turbopack for faster development builds.

## Tech Stack

- **Framework**: Next.js 15.5.6 with App Router
- **Language**: TypeScript 5+ (strict mode enabled)
- **Styling**: Tailwind CSS v4 with PostCSS
- **Build Tool**: Turbopack (Next.js's new bundler)
- **Linting**: ESLint with next/core-web-vitals and next/typescript configs
- **Fonts**: Geist Sans and Geist Mono (via next/font/google)

## Development Commands

```bash
# Start development server with Turbopack
npm run dev

# Build for production with Turbopack
npm run build

# Start production server
npm start

# Run ESLint
npm run lint
```

## Project Structure

- **`app/`**: Next.js App Router directory
  - `layout.tsx`: Root layout with font configuration and metadata
  - `page.tsx`: Home page component
  - `globals.css`: Global styles including Tailwind directives
- **`public/`**: Static assets (images, icons)
- **Path aliases**: `@/*` maps to root directory (configured in tsconfig.json)

## TypeScript Configuration

- Target: ES2017
- Strict mode enabled
- Module resolution: bundler (optimized for modern bundlers)
- Path alias `@/*` available for imports from project root

## Architecture Notes

This project follows Next.js 15 App Router conventions:

- **Server Components by default**: All components in `app/` are React Server Components unless marked with `'use client'`
- **File-based routing**: Pages are defined by `page.tsx` files within the `app/` directory
- **Layouts**: Shared UI is defined in `layout.tsx` files
- **Metadata API**: SEO metadata is exported from page and layout components

## Styling Approach

- Uses Tailwind CSS v4 (latest version with native CSS support)
- Custom CSS variables for fonts set in layout.tsx
- Dark mode support via Tailwind's `dark:` variant
- Responsive design using Tailwind's breakpoint prefixes (sm:, md:, etc.)

## Testing

No test framework is currently configured. When adding tests, consider:
- Next.js recommends Jest + React Testing Library for unit/integration tests
- Playwright or Cypress for E2E testing
