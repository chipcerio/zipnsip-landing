# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js 16.1.1 application built with TypeScript, React 19, and Tailwind CSS v4. The project uses pnpm as the package manager and follows the Next.js App Router architecture.

## Development Commands

### Package Management
- **Install dependencies**: `pnpm install`
- **Add dependency**: `pnpm add <package>`
- **Add dev dependency**: `pnpm add -D <package>`

### Development
- **Start dev server**: `pnpm dev` (runs on http://localhost:3000)
- **Build for production**: `pnpm build`
- **Start production server**: `pnpm start`
- **Lint code**: `pnpm lint`

## Architecture

### Tech Stack
- **Framework**: Next.js 16.1.1 with App Router
- **React**: Version 19.2.3
- **TypeScript**: Version 5.9.3
- **Styling**: Tailwind CSS v4 with PostCSS
- **Fonts**: Geist Sans and Geist Mono (via next/font/google)
- **Linting**: ESLint with Next.js config

### Directory Structure
```
src/
  app/              # Next.js App Router pages and layouts
    layout.tsx      # Root layout with fonts and metadata
    page.tsx        # Home page
    globals.css     # Global styles with Tailwind and CSS variables
public/             # Static assets (SVGs, images)
```

### Key Configuration Files
- **next.config.ts**: Next.js configuration (currently minimal)
- **tsconfig.json**: TypeScript configuration with path aliases (`@/*` → `./src/*`)
- **eslint.config.mjs**: ESLint configuration using Next.js presets
- **postcss.config.mjs**: PostCSS configuration for Tailwind CSS v4
- **package.json**: Uses pnpm@8.15.6 as package manager

### Styling System
- **Tailwind CSS v4** is configured via PostCSS plugin `@tailwindcss/postcss`
- Global CSS variables defined in `globals.css` for theming:
  - `--background` and `--foreground` with dark mode support
  - Custom theme variables using `@theme inline` directive
- Geist fonts are loaded and available as CSS variables:
  - `--font-geist-sans` (sans-serif)
  - `--font-geist-mono` (monospace)

### TypeScript Configuration
- **Path alias**: `@/*` maps to `./src/*` for cleaner imports
- **Strict mode** enabled
- **JSX**: Uses `react-jsx` transform (React 19)
- **Module resolution**: bundler mode for Next.js compatibility

## Important Notes

- This project uses **pnpm**, not npm or yarn. Always use `pnpm` for package management.
- The App Router pattern means pages are defined by `page.tsx` files inside `src/app/`.
- Layouts are defined by `layout.tsx` files and automatically wrap child pages.
- Server Components are the default in App Router; use `"use client"` directive for client components.
- Tailwind CSS v4 uses a different configuration approach than v3 (PostCSS plugin instead of config file).
