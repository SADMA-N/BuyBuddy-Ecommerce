import { boolean, integer, numeric, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core'

export const products = pgTable('products', {
  id: uuid().primaryKey().defaultRandom(),
  title: text().notNull(),
  description: text(),
  price: numeric({ precision: 10, scale: 2 }).notNull().default('0'),
  stock: integer().notNull().default(0),
  category: text(),
  imageUrl: text('image_url'),
  isActive: boolean('is_active').notNull().default(true),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow(),
}).enableRLS()
