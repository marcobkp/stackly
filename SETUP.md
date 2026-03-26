# Stackly — Setup Guide

## Quick Start

### 1. Configure environment
```bash
cp .env.example .env
# Edit .env with your PostgreSQL connection string and NextAuth secret
```

### 2. Set up database
```bash
# Push schema to database
npm run db:push

# Optional: seed demo data
npm run db:seed
```

### 3. Run development server
```bash
npm run dev
```

Visit http://localhost:3000

### Demo credentials (after seeding)
- Email: `alice@stackly.dev`
- Password: `password123`

---

## Tech Stack
- **Next.js 16** (App Router) + TypeScript
- **Tailwind CSS** — design system with Inter font
- **Prisma** + PostgreSQL — database ORM
- **NextAuth.js** — authentication (credentials + OAuth)
- **dnd-kit** — drag and drop for cards and columns
- **Zustand** — optimistic state management
- **Radix UI** — accessible modal, dropdown, avatar primitives
- **react-hot-toast** — toast notifications
- **Zod** + **react-hook-form** — form validation

## Database Commands
```bash
npm run db:generate    # Generate Prisma client
npm run db:push        # Push schema (dev)
npm run db:migrate     # Create migration (prod)
npm run db:studio      # Open Prisma Studio
npm run db:seed        # Seed demo data
```

## Project Structure
```
src/
  app/
    (auth)/          # Login, Register pages
    (dashboard)/     # Protected app pages
      dashboard/     # Board grid overview
      board/[id]/    # Kanban board view
    api/             # REST API routes
  components/
    auth/            # Login/Register forms
    board/           # Board canvas, column, card, modal
    dashboard/       # Board card, create modal
    layout/          # Sidebar, Topbar, UserMenu
    ui/              # Button, Input, Modal, Avatar, Badge...
  lib/
    auth.ts          # NextAuth config
    prisma.ts        # Singleton Prisma client
    utils.ts         # cn(), formatDate(), etc.
    validations/     # Zod schemas
  store/
    board-store.ts   # Optimistic board/column/card state
    ui-store.ts      # Modal/overlay state
  types/
    index.ts         # Full TypeScript types
  prisma/
    schema.prisma    # Database schema
    seed.ts          # Demo data
```
