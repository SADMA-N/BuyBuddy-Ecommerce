# Copilot Instructions for BuyBuddy-Ecommerce

## Package Manager

**Always use Bun, never npm/yarn/pnpm:**
- `bun install` for installing dependencies
- `bun run <script>` for running scripts
- `bunx <package>` instead of `npx`
- Bun automatically loads `.env` and `.env.local` files

## Build, Test, and Lint Commands

### Development
```bash
bun run dev              # Start dev server on http://localhost:3000
bun run build            # Build for production (outputs to .output/)
bun run preview          # Preview production build
```

### Testing
```bash
bun run test             # Run all tests with Vitest
```

To run a single test file:
```bash
bun test path/to/test.test.ts
```

### Code Quality
```bash
bun run lint             # Run ESLint
bun run format           # Run Prettier
bun run check            # Format with Prettier + fix with ESLint
```

### Database
```bash
bun run db:generate      # Generate migration files from schema changes
bun run db:migrate       # Apply pending migrations
bun run db:push          # Push schema changes directly (dev only)
bun run db:pull          # Pull schema from database
bun run db:studio        # Open Drizzle Studio GUI
```

**Important:** Use `db:push` for rapid development, but always use `db:generate` + `db:migrate` before committing.

## Architecture

### Tech Stack Core
- **Frontend:** React 19, TypeScript, Vite
- **Routing:** TanStack Router (file-based routing)
- **Data Fetching:** TanStack Query + oRPC
- **Database:** PostgreSQL via Bun.SQL (native)
- **ORM:** Drizzle ORM
- **Styling:** Tailwind CSS v4
- **State:** Zustand for global state

### Key Architectural Patterns

**File-Based Routing:**
- Routes live in `src/routes/`
- Route tree auto-generated in `src/routeTree.gen.ts` (don't edit manually)
- Root layout: `src/routes/__root.tsx`
- API routes: `src/routes/api.$.ts` and `src/routes/api.rpc.$.ts`

**Data Fetching Flow:**
1. oRPC procedures defined in `src/orpc/router/`
2. Client created in `src/orpc/client.ts`
3. TanStack Query hooks auto-generated from oRPC schema
4. Integrated via `src/integrations/tanstack-query/`

**Database Layer:**
- Schema: `src/db/schema.ts` (and `src/db/schema/` for split schemas)
- Database instance: `src/db/index.ts` uses `Bun.SQL` (not `pg` or `postgres.js`)
- Migrations: `supabase/migrations/` (configured in `drizzle.config.ts`)

### Bun-Specific Database Usage
```typescript
// Use Bun.SQL, not node-postgres
import { drizzle } from 'drizzle-orm/bun-sql'
const client = new Bun.SQL(process.env.DATABASE_URL!)
export const db = drizzle({ client, schema })
```

## Key Conventions

### Environment Variables
- Use T3Env for type-safe environment variables in `src/env.ts`
- Client vars must be prefixed with `VITE_`
- Access via: `import { env } from '@/env'`
- Bun auto-loads `.env` and `.env.local` (no `dotenv` package needed)

### Path Aliases
- `@/` maps to `src/` (configured in `vite.config.ts` and `tsconfig.json`)
- Example: `import { db } from '@/db'`

### Component Patterns
- UI components with Radix UI primitives in `src/components/`
- Use `class-variance-authority` (cva) for component variants
- Utility function `cn()` from `tailwind-merge` for className merging

### State Management
- Global state: Zustand stores in `src/stores/`
- Server state: TanStack Query (don't duplicate in Zustand)
- Form state: TanStack Form

### API Layer (oRPC)
- Define procedures in `src/orpc/router/`
- Export from `src/orpc/router/index.ts`
- Use Zod for input/output validation
- TanStack Query integration auto-generates hooks

Example procedure structure:
```typescript
export const myProcedure = orpc
  .input(z.object({ id: z.string() }))
  .output(z.object({ data: z.any() }))
  .handler(async ({ input }) => {
    // implementation
    return { data: null }
  })
```

### Database Conventions
- Always define schema with Drizzle in `src/db/schema.ts`
- Use `db:generate` to create migration files, never write them manually
- Migrations are timestamped and stored in `supabase/migrations/`
- Use Drizzle's query API, not raw SQL when possible

### React Compiler
- Project uses Babel React Compiler (`babel-plugin-react-compiler`)
- Avoid manual memoization (useMemo/useCallback) unless necessary
- Compiler will optimize automatically

### Testing
- Vitest for unit tests
- Testing Library for React components
- Tests should be colocated: `ComponentName.test.tsx`

## Project Structure
```
src/
├── routes/              # File-based routing
├── components/          # Reusable UI components
├── orpc/               # API procedures (oRPC router + client)
├── db/                 # Database schema and connection
├── db-collections/     # TanStack DB collections
├── stores/             # Zustand state stores
├── hooks/              # Custom React hooks
├── contexts/           # React context providers
├── lib/                # Utility functions
├── types/              # TypeScript type definitions
├── integrations/       # Third-party integrations
├── data/               # Static data/fixtures
└── mock/               # Mock data for development

supabase/migrations/    # Drizzle migrations
```

## Notes
- Demo files (prefixed with `demo`) can be safely deleted
- The project uses Nitro for SSR/SSG capabilities
- React 19 features are available (use actions, use optimistic updates, etc.)
- TanStack Router DevTools and Query DevTools are enabled in development
