export interface ProductImage {
  url: string
  alt: string
  isPrimary: boolean
}

export interface ProductPricing {
  currentPrice: number
  originalPrice: number
  currency: string
  currencySymbol: string
  discountPercentage: number
}

export interface ProductRating {
  average: number
  count: number
}

export interface ProductShipping {
  freeShipping: boolean
  estimatedDays: number
  cost: number
}

export interface ProductVariant {
  id: string
  type: 'color' | 'size' | 'material'
  value: string
  priceModifier: number
  stock: number
  imageUrl?: string
}

export interface ShippingOption {
  method: string
  cost: number
  estimatedDays: number
}

export type StockStatus = 'in_stock' | 'low_stock' | 'out_of_stock'
export type ProductBadge = 'choice' | 'top_seller' | 'new' | 'verified'

export interface Product {
  id: string
  title: string
  slug: string
  description: string
  descriptionShort: string
  images: Array<ProductImage>
  vendor: {
    id: string
    name: string
    isVerified: boolean
  }
  pricing: ProductPricing
  rating: ProductRating
  shipping: ProductShipping
  stockStatus: StockStatus
  stock: number
  badges: Array<ProductBadge>
  categoryId: string
  keyFeatures: Array<string>
  variants: Array<ProductVariant>
  shippingOptions: Array<ShippingOption>
  returnPolicy: string
  warranty: string
  createdAt: string
}

export interface ProductFilters {
  category?: string
  minPrice?: number
  maxPrice?: number
  minRating?: number
  search?: string
  freeShipping?: boolean
  onSale?: boolean
  inStock?: boolean
  sort?: ProductSortOption
  page?: number
  limit?: number
}

export type ProductSortOption =
  | 'relevance'
  | 'price_asc'
  | 'price_desc'
  | 'rating_desc'
  | 'created_desc'
  | 'sales_desc'
  | 'discount_desc'

export interface PaginatedProducts {
  products: Array<Product>
  total: number
  page: number
  limit: number
  totalPages: number
  hasMore: boolean
}
