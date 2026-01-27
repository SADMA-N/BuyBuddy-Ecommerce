import { db } from '../db'
import type { PaginatedProducts, Product, ProductFilters } from '../../types/product'
import type { Category } from '../../types/category'
import type { CarouselSlide } from '../../types/carousel'

// Simulate network delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))
const randomDelay = () => delay(Math.random() * 300 + 200) // 200-500ms

export const productService = {
  async getProducts(filters: ProductFilters = {}): Promise<PaginatedProducts> {
    await randomDelay()
    return db.filterProducts(filters)
  },

  async getProductById(id: string): Promise<Product | null> {
    await randomDelay()
    return db.getProductById(id) || null
  },

  async getProductBySlug(slug: string): Promise<Product | null> {
    await randomDelay()
    return db.getProductBySlug(slug) || null
  },

  async getTodaysDeals(): Promise<Array<Product>> {
    await randomDelay()
    return db.todaysDeals
  },

  async getCategories(): Promise<Array<Category>> {
    await randomDelay()
    return db.categories
  },

  async getCategoryById(id: string): Promise<Category | null> {
    await randomDelay()
    return db.getCategoryById(id) || null
  },

  async getCarouselSlides(): Promise<Array<CarouselSlide>> {
    await randomDelay()
    return db.carouselSlides
  },

  async searchProducts(query: string, limit = 10): Promise<Array<Product>> {
    await delay(150) // Faster for autocomplete
    return db.searchProducts(query, limit)
  },

  async getRelatedProducts(productId: string, limit = 8): Promise<Array<Product>> {
    await randomDelay()
    const product = db.getProductById(productId)
    if (!product) return []

    return db
      .filterProducts({ category: product.categoryId, limit: limit + 1 })
      .products.filter((p) => p.id !== productId)
      .slice(0, limit)
  },

  async getProductsByCategory(categoryId: string, limit = 20): Promise<Array<Product>> {
    await randomDelay()
    return db.filterProducts({ category: categoryId, limit }).products
  },
}
