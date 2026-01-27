import { createVendors } from './factories/vendor.factory'
import { createProducts, createTodaysDeals } from './factories/product.factory'
import { createCarouselSlides } from './factories/carousel.factory'
import { CATEGORIES } from './seeds/categories'
import type { PaginatedProducts, Product, ProductFilters } from '../types/product'
import type { Vendor } from '../types/vendor'
import type { Category } from '../types/category'
import type { CarouselSlide } from '../types/carousel'

const PRODUCT_COUNT = 500
const VENDOR_COUNT = 50
const DEALS_COUNT = 20

class MockDatabase {
  private static instance: MockDatabase | null = null
  private initialized = false

  private _vendors: Array<Vendor> = []
  private _products: Array<Product> = []
  private _todaysDeals: Array<Product> = []
  private _carouselSlides: Array<CarouselSlide> = []
  private _categories: Array<Category> = []

  private constructor() {}

  static getInstance(): MockDatabase {
    if (!MockDatabase.instance) {
      MockDatabase.instance = new MockDatabase()
    }
    return MockDatabase.instance
  }

  private init(): void {
    if (this.initialized) return

    // Generate vendors first
    this._vendors = createVendors(VENDOR_COUNT)

    // Generate products with vendor pool
    this._products = createProducts(PRODUCT_COUNT, this._vendors)

    // Generate today's deals (products with high discounts)
    this._todaysDeals = createTodaysDeals(DEALS_COUNT, this._vendors)

    // Generate carousel slides
    this._carouselSlides = createCarouselSlides()

    // Copy categories and update product counts
    this._categories = CATEGORIES.map((cat) => ({
      ...cat,
      productCount: this._products.filter((p) => p.categoryId === cat.id).length,
    }))

    this.initialized = true
  }

  get vendors(): Array<Vendor> {
    this.init()
    return this._vendors
  }

  get products(): Array<Product> {
    this.init()
    return this._products
  }

  get todaysDeals(): Array<Product> {
    this.init()
    return this._todaysDeals
  }

  get carouselSlides(): Array<CarouselSlide> {
    this.init()
    return this._carouselSlides
  }

  get categories(): Array<Category> {
    this.init()
    return this._categories
  }

  getProductById(id: string): Product | undefined {
    this.init()
    return this._products.find((p) => p.id === id) || this._todaysDeals.find((p) => p.id === id)
  }

  getProductBySlug(slug: string): Product | undefined {
    this.init()
    return this._products.find((p) => p.slug === slug) || this._todaysDeals.find((p) => p.slug === slug)
  }

  getVendorById(id: string): Vendor | undefined {
    this.init()
    return this._vendors.find((v) => v.id === id)
  }

  getCategoryById(id: string): Category | undefined {
    this.init()
    return this._categories.find((c) => c.id === id)
  }

  filterProducts(filters: ProductFilters): PaginatedProducts {
    this.init()

    let filtered = [...this._products]

    // Filter by category
    if (filters.category) {
      filtered = filtered.filter((p) => p.categoryId === filters.category)
    }

    // Filter by search term
    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(searchLower) ||
          p.description.toLowerCase().includes(searchLower) ||
          p.vendor.name.toLowerCase().includes(searchLower)
      )
    }

    // Filter by price range
    if (filters.minPrice !== undefined) {
      filtered = filtered.filter((p) => p.pricing.currentPrice >= filters.minPrice!)
    }
    if (filters.maxPrice !== undefined) {
      filtered = filtered.filter((p) => p.pricing.currentPrice <= filters.maxPrice!)
    }

    // Filter by rating
    if (filters.minRating !== undefined) {
      filtered = filtered.filter((p) => p.rating.average >= filters.minRating!)
    }

    // Filter by free shipping
    if (filters.freeShipping) {
      filtered = filtered.filter((p) => p.shipping.freeShipping)
    }

    // Filter by on sale
    if (filters.onSale) {
      filtered = filtered.filter((p) => p.pricing.discountPercentage > 0)
    }

    // Filter by in stock
    if (filters.inStock) {
      filtered = filtered.filter((p) => p.stockStatus !== 'out_of_stock')
    }

    // Sort
    switch (filters.sort) {
      case 'price_asc':
        filtered.sort((a, b) => a.pricing.currentPrice - b.pricing.currentPrice)
        break
      case 'price_desc':
        filtered.sort((a, b) => b.pricing.currentPrice - a.pricing.currentPrice)
        break
      case 'rating_desc':
        filtered.sort((a, b) => b.rating.average - a.rating.average)
        break
      case 'created_desc':
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        break
      case 'discount_desc':
        filtered.sort((a, b) => b.pricing.discountPercentage - a.pricing.discountPercentage)
        break
      case 'sales_desc':
        filtered.sort((a, b) => b.rating.count - a.rating.count)
        break
      case 'relevance':
      default:
        // Default sorting by a combination of rating and sales
        filtered.sort((a, b) => b.rating.average * b.rating.count - a.rating.average * a.rating.count)
    }

    // Pagination
    const page = filters.page || 1
    const limit = filters.limit || 20
    const total = filtered.length
    const totalPages = Math.ceil(total / limit)
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit

    return {
      products: filtered.slice(startIndex, endIndex),
      total,
      page,
      limit,
      totalPages,
      hasMore: page < totalPages,
    }
  }

  searchProducts(query: string, limit = 10): Array<Product> {
    this.init()
    const queryLower = query.toLowerCase()
    return this._products
      .filter(
        (p) =>
          p.title.toLowerCase().includes(queryLower) ||
          p.description.toLowerCase().includes(queryLower)
      )
      .slice(0, limit)
  }
}

export const db = MockDatabase.getInstance()
