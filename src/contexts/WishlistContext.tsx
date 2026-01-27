import * as React from 'react'
import { createContext, useContext, useEffect, useReducer } from 'react'
import type { Product } from '../types/product'

const STORAGE_KEY = 'BuyBuddy-wishlist'

interface WishlistItem {
  productId: string
  product: Product
  addedAt: string
}

interface WishlistState {
  items: Array<WishlistItem>
  count: number
}

interface WishlistActions {
  toggleItem: (product: Product) => void
  removeItem: (productId: string) => void
  clearWishlist: () => void
  isInWishlist: (productId: string) => boolean
}

type WishlistAction =
  | { type: 'TOGGLE_ITEM'; payload: Product }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'CLEAR_WISHLIST' }
  | { type: 'LOAD_WISHLIST'; payload: WishlistState }

function wishlistReducer(state: WishlistState, action: WishlistAction): WishlistState {
  switch (action.type) {
    case 'TOGGLE_ITEM': {
      const product = action.payload
      const existingIndex = state.items.findIndex((item) => item.productId === product.id)

      if (existingIndex >= 0) {
        // Remove if exists
        const newItems = state.items.filter((_, index) => index !== existingIndex)
        return { items: newItems, count: newItems.length }
      } else {
        // Add if not exists
        const newItem: WishlistItem = {
          productId: product.id,
          product,
          addedAt: new Date().toISOString(),
        }
        const newItems = [...state.items, newItem]
        return { items: newItems, count: newItems.length }
      }
    }

    case 'REMOVE_ITEM': {
      const newItems = state.items.filter((item) => item.productId !== action.payload)
      return { items: newItems, count: newItems.length }
    }

    case 'CLEAR_WISHLIST':
      return { items: [], count: 0 }

    case 'LOAD_WISHLIST':
      return action.payload

    default:
      return state
  }
}

const initialState: WishlistState = {
  items: [],
  count: 0,
}

interface WishlistContextValue extends WishlistState, WishlistActions {}

const WishlistContext = createContext<WishlistContextValue | null>(null)

export function useWishlist() {
  const context = useContext(WishlistContext)
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider')
  }
  return context
}

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(wishlistReducer, initialState)

  // Load wishlist from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        dispatch({ type: 'LOAD_WISHLIST', payload: parsed })
      }
    } catch (error) {
      console.error('Failed to load wishlist from localStorage:', error)
    }
  }, [])

  // Save wishlist to localStorage on change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch (error) {
      console.error('Failed to save wishlist to localStorage:', error)
    }
  }, [state])

  const toggleItem = (product: Product) => {
    dispatch({ type: 'TOGGLE_ITEM', payload: product })
  }

  const removeItem = (productId: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: productId })
  }

  const clearWishlist = () => {
    dispatch({ type: 'CLEAR_WISHLIST' })
  }

  const isInWishlist = (productId: string) => {
    return state.items.some((item) => item.productId === productId)
  }

  const value: WishlistContextValue = {
    ...state,
    toggleItem,
    removeItem,
    clearWishlist,
    isInWishlist,
  }

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}
