import { drizzle } from 'drizzle-orm/bun-sql'

import * as schema from './schema.ts'

const client = new Bun.SQL(process.env.DATABASE_URL!)

export const db = drizzle({client , schema })
