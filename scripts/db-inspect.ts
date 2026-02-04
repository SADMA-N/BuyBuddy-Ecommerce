import { drizzle } from 'drizzle-orm/bun-sql'
import { pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core'

const products = pgTable('products', {      // wee need to push this schema to the database using ai 
  id: uuid().primaryKey().defaultRandom(),
  title: text(),
  description: text(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow(),
})

const client = new Bun.SQL(process.env.DATABASE_URL!)
const db = drizzle({ client })

const [product] = await db.select().from(products).limit(1)

console.log(product)

export {}
