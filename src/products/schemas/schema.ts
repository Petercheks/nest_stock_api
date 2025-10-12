import {
  pgTable,
  uuid,
  varchar,
  timestamp,
  text,
  integer,
} from 'drizzle-orm/pg-core';
import { categories } from 'src/categories/schemas/schema';

export { categories } from 'src/categories/schemas/schema';

export const products = pgTable('products', {
  id: uuid('id').primaryKey().defaultRandom(),
  category_id: uuid('category_id')
    .references(() => categories.id)
    .notNull(),
  name: varchar('name').notNull(),
  description: text('description'),
  image_base_url: varchar('image_base_url'),
  detail_id: uuid('detail_id'),
  detail_type: varchar('detail_type'),

  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
  deleted_at: timestamp('deleted_at'),
});

export const imagesProducts = pgTable('images_products', {
  id: uuid('id').primaryKey().defaultRandom(),
  product_id: uuid('product_id')
    .references(() => products.id)
    .notNull(),
  url: text('url').notNull(),
  order: integer('order').notNull(),

  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
  deleted_at: timestamp('deleted_at'),
});

export const usersProducts = pgTable('users_products', {
  user_id: uuid('user_id').notNull(),
  product_id: uuid('product_id')
    .references(() => products.id)
    .notNull(),
  status: varchar('status').notNull(),
});

export const booksDetails = pgTable('books_details', {
  id: uuid('id').primaryKey().defaultRandom(),
  author: varchar('author'),
  isbn: varchar('isbn'),
  synopsis: text('synopsis'),
  condition: varchar('condition'),

  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
  deleted_at: timestamp('deleted_at'),
});
