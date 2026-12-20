# Shaivik Technologies Website

Official company website project for **Shaivik Technologies** (`shaiviktechnologies.in`).

## Project Overview

This repository contains the foundation for Shaivik Technologies' official website. The project is designed with a scalable Clean Architecture and feature-first modular structure to support future high-performance interactive and 3D WebGL user experiences.

## Technology Stack

- **Framework**: Next.js 16 (App Router)
- **UI Library**: React 19
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS v4
- **Code Quality**: ESLint, Prettier
- **Architecture**: Clean Architecture + Feature-First Design

## Clean Architecture & Structure

The codebase strictly enforces unidirectional dependency flow pointing inward toward domain abstractions.

```
/Users/rakesh/website/
├── app/                      # Next.js App Router (Routing, Layouts, Pages composition)
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   └── favicon.ico
│
├── src/
│   ├── core/                 # Shared utilities, constants, config, errors, types
│   │   ├── config/
│   │   ├── constants/
│   │   ├── errors/
│   │   ├── types/
│   │   └── utils/
│   │
│   ├── domain/               # Core business entities & repository contracts (Zero external dependencies)
│   │   ├── entities/
│   │   └── repositories/
│   │
│   ├── application/          # Use cases & business logic
│   │   └── use-cases/
│   │
│   ├── infrastructure/       # External services & repository implementations
│   │   ├── api/
│   │   ├── repositories/
│   │   └── services/
│   │
│   ├── presentation/         # React UI presentation layer
│   │   ├── components/
│   │   │   ├── common/
│   │   │   ├── layout/
│   │   │   └── sections/
│   │   ├── hooks/
│   │   └── providers/
│   │
│   └── features/             # Feature-based modular logic
│       ├── home/
│       ├── services/
│       ├── products/
│       ├── projects/
│       ├── about/
│       └── contact/
│
├── public/                   # Static assets
│   ├── images/
│   ├── logos/
│   ├── models/
│   └── textures/
│
├── .env.example
├── .gitignore
├── README.md
├── package.json
└── tsconfig.json
```

## Getting Started

### Installation

Install dependencies:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to view the application.

### Validation Commands

- **Type Check**: `npm run type-check`
- **Lint Check**: `npm run lint`
- **Lint Fix**: `npm run lint:fix`
- **Format Check**: `npm run format:check`
- **Format Code**: `npm run format`
- **Production Build**: `npm run build`
- **Production Start**: `npm run start`

## Design Tokens & Responsive System

- **Background**: Deep Navy (`#050814`)
- **Primary**: Electric Blue (`#0066ff`)
- **Secondary**: Cyan (`#06b6d4`)
- **Foreground**: White (`#ffffff`)
- **Muted**: Cool Gray (`#94a3b8`)

### Breakpoints

- **Mobile**: `< 650px`
- **Tablet**: `650px – 1299px`
- **Desktop**: `>= 1300px`
