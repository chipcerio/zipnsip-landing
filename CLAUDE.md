# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **Zip 'N Sip Franchise Landing Page** - a Next.js 16.1.1 application built with TypeScript, React 19, and Tailwind CSS v4. The project showcases a vibrant, modern landing page for a Philippine-based beverage franchise business. The project uses pnpm as the package manager and follows the Next.js App Router architecture.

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
    page.tsx        # Main landing page (Zip 'N Sip franchise page)
    franchise/      # Original franchise page (now replaced by main page)
      page.tsx
    globals.css     # Global styles with Tailwind and CSS variables
public/             # Static assets (SVGs, images)
```

### Application Features

The main landing page (`src/app/page.tsx`) includes:
- **Hero Section**: Animated gradient background with rotating logo
- **Statistics Showcase**: Key franchise metrics (200+ franchises, ROI details)
- **Benefits Section**: Three-card grid highlighting business advantages
- **Menu Preview**: Six best-selling products with emoji representations
- **Testimonials Carousel**: Auto-rotating customer success stories
- **Investment Packages**: Three franchise tiers (Kiosk, Store, Premium)
- **Call-to-Action**: Urgency-driven conversion section
- **Footer**: Contact information and navigation links

### Design System

- **Color Palette**:
  - Yellow (#FFD700): Primary accent
  - Orange (#FFA500): Secondary accent
  - Lime (#9ACD32): Tertiary accent
  - Pink (#FF1493): Highlight color
  - Black (#1a1a1a): Text and backgrounds
  - Cream (#FFF8DC): Light backgrounds

- **Typography**:
  - Bebas Neue: Display headings
  - Pacifico: Logo and branded text
  - Quicksand: Body text (weights: 400, 600, 700)

- **Animations**:
  - Slide-in animations for hero content
  - Rotating logo (20s infinite)
  - Pop-in effects for stat cards
  - Pulse animation for urgency badges
  - Smooth transitions on hover states

### Key Configuration Files
- **next.config.ts**: Next.js configuration (currently minimal)
- **tsconfig.json**: TypeScript configuration with path aliases (`@/*` → `./src/*`)
- **eslint.config.mjs**: ESLint configuration using Next.js presets
- **postcss.config.mjs**: PostCSS configuration for Tailwind CSS v4
- **package.json**: Uses pnpm@8.15.6 as package manager

### Styling System
- **Tailwind CSS v4** is configured via PostCSS plugin `@tailwindcss/postcss`
- **CSS-in-JS** approach used in main landing page via Next.js `styled-jsx`
- Custom CSS variables defined inline for the Zip 'N Sip brand:
  - `--yellow`, `--orange`, `--lime`, `--pink` for accent colors
  - `--black`, `--dark-gray`, `--white`, `--cream` for neutrals
- Global CSS variables defined in `globals.css` for theming:
  - `--background` and `--foreground` with dark mode support
  - Custom theme variables using `@theme inline` directive
- Geist fonts are loaded and available as CSS variables:
  - `--font-geist-sans` (sans-serif)
  - `--font-geist-mono` (monospace)
- Google Fonts imported for Zip 'N Sip branding:
  - Bebas Neue, Quicksand, Pacifico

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
- The main landing page uses **styled-jsx** for scoped CSS styling instead of Tailwind classes.
- The page is a **client component** (`"use client"`) due to interactive features like testimonial carousel.
- All interactive state management uses React hooks (useState, useEffect).

## Content Guidelines

When updating content for the Zip 'N Sip landing page:
- Maintain the vibrant, energetic brand voice
- Use Philippine peso (₱) for pricing
- Keep the focus on franchise opportunity benefits
- Testimonials should reference Philippine locations
- Investment packages are tiered: Kiosk (₱350K), Store (₱550K), Premium (₱750K)
- ROI timeline is 6-8 months
- Emphasize low capital investment and quick returns
