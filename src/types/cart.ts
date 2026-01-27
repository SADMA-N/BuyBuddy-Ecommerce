import type { Product, ProductVariant } from './product'

export interface CartItem {
  productId: string
  product: Product
  quantity: number
  selectedVariants: Array<SelectedVariant>
  addedAt: string
}

export interface SelectedVariant {
  type: ProductVariant['type']
  variantId: string
  value: string
}

export interface Cart {
  items: Array<CartItem>
  totalItems: number
  totalPrice: number
  currency: string
}

export interface CartActions {
  addItem: (product: Product, quantity?: number, variants?: Array<SelectedVariant>) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  isInCart: (productId: string) => boolean
  getItemQuantity: (productId: string) => number
}
