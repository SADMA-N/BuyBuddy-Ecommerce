import * as React from 'react'
import { createContext, useContext, useEffect, useReducer } from 'react'
import type { Cart, CartActions, CartItem, SelectedVariant } from '../types/cart'
import type { Product } from '../types/product'

const STORAGE_KEY = 'BuyBuddy-cart'

type CartState = Cart

type CartAction =
  | { type: 'ADD_ITEM'; payload: { product: Product; quantity: number; variants: Array<SelectedVariant> } }
  | { type: 'REMOVE_ITEM'; payload: { productId: string } }
  | { type: 'UPDATE_QUANTITY'; payload: { productId: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'LOAD_CART'; payload: Cart }

function calculateTotals(items: Array<CartItem>): { totalItems: number; totalPrice: number } {
  return items.reduce(
    (acc, item) => ({
      totalItems: acc.totalItems + item.quantity,
      totalPrice: acc.totalPrice + item.product.pricing.currentPrice * item.quantity,
    }),
    { totalItems: 0, totalPrice: 0 }
  )
}

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, quantity, variants } = action.payload
      const existingIndex = state.items.findIndex((item) => item.productId === product.id)

      let newItems: Array<CartItem>
      if (existingIndex >= 0) {
        newItems = state.items.map((item, index) =>
          index === existingIndex
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      } else {
        const newItem: CartItem = {
          productId: product.id,
          product,
          quantity,
          selectedVariants: variants,
          addedAt: new Date().toISOString(),
        }
        newItems = [...state.items, newItem]
      }

      const totals = calculateTotals(newItems)
      return { ...state, items: newItems, ...totals }
    }

    case 'REMOVE_ITEM': {
      const newItems = state.items.filter((item) => item.productId !== action.payload.productId)
      const totals = calculateTotals(newItems)
      return { ...state, items: newItems, ...totals }
    }

    case 'UPDATE_QUANTITY': {
      const { productId, quantity } = action.payload
      if (quantity <= 0) {
        const newItems = state.items.filter((item) => item.productId !== productId)
        const totals = calculateTotals(newItems)
        return { ...state, items: newItems, ...totals }
      }

      const newItems = state.items.map((item) =>
        item.productId === productId ? { ...item, quantity } : item
      )
      const totals = calculateTotals(newItems)
      return { ...state, items: newItems, ...totals }
    }

    case 'CLEAR_CART':
      return { items: [], totalItems: 0, totalPrice: 0, currency: 'BDT' }

    case 'LOAD_CART':
      return action.payload

    default:
      return state
  }
}

const initialState: CartState = {
  items: [],
  totalItems: 0,
  totalPrice: 0,
  currency: 'BDT',
}

interface CartContextValue extends Cart, CartActions {}

const CartContext = createContext<CartContextValue | null>(null)

export function useCart() {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, initialState)

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        dispatch({ type: 'LOAD_CART', payload: parsed })
      }
    } catch (error) {
      console.error('Failed to load cart from localStorage:', error)
    }
  }, [])

  // Save cart to localStorage on change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch (error) {
      console.error('Failed to save cart to localStorage:', error)
    }
  }, [state])

  const addItem = (product: Product, quantity = 1, variants: Array<SelectedVariant> = []) => {
    dispatch({ type: 'ADD_ITEM', payload: { product, quantity, variants } })
  }

  const removeItem = (productId: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: { productId } })
  }

  const updateQuantity = (productId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, quantity } })
  }

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' })
  }

  const isInCart = (productId: string) => {
    return state.items.some((item) => item.productId === productId)
  }

  const getItemQuantity = (productId: string) => {
    const cartItem = state.items.find((i) => i.productId === productId)
    return cartItem?.quantity ?? 0
  }

  const value: CartContextValue = {
    ...state,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    isInCart,
    getItemQuantity,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
