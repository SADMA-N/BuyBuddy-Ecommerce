import * as React from 'react'
import { createContext, useCallback, useContext, useEffect, useReducer } from 'react'
import type { ProductFilters, ProductSortOption } from '../types/product'

interface FilterState extends ProductFilters {}

interface FilterActions {
  setCategory: (category?: string) => void
  setPriceRange: (min?: number, max?: number) => void
  setMinRating: (rating?: number) => void
  setSearch: (search?: string) => void
  setFreeShipping: (value: boolean) => void
  setOnSale: (value: boolean) => void
  setInStock: (value: boolean) => void
  setSort: (sort: ProductSortOption) => void
  clearFilters: () => void
  getActiveFilterCount: () => number
}

type FilterAction =
  | { type: 'SET_CATEGORY'; payload?: string }
  | { type: 'SET_PRICE_RANGE'; payload: { min?: number; max?: number } }
  | { type: 'SET_MIN_RATING'; payload?: number }
  | { type: 'SET_SEARCH'; payload?: string }
  | { type: 'SET_FREE_SHIPPING'; payload: boolean }
  | { type: 'SET_ON_SALE'; payload: boolean }
  | { type: 'SET_IN_STOCK'; payload: boolean }
  | { type: 'SET_SORT'; payload: ProductSortOption }
  | { type: 'CLEAR_FILTERS' }
  | { type: 'LOAD_FROM_URL'; payload: FilterState }

const initialState: FilterState = {
  category: undefined,
  minPrice: undefined,
  maxPrice: undefined,
  minRating: undefined,
  search: undefined,
  freeShipping: false,
  onSale: false,
  inStock: false,
  sort: 'relevance',
}

function filterReducer(state: FilterState, action: FilterAction): FilterState {
  switch (action.type) {
    case 'SET_CATEGORY':
      return { ...state, category: action.payload }
    case 'SET_PRICE_RANGE':
      return { ...state, minPrice: action.payload.min, maxPrice: action.payload.max }
    case 'SET_MIN_RATING':
      return { ...state, minRating: action.payload }
    case 'SET_SEARCH':
      return { ...state, search: action.payload }
    case 'SET_FREE_SHIPPING':
      return { ...state, freeShipping: action.payload }
    case 'SET_ON_SALE':
      return { ...state, onSale: action.payload }
    case 'SET_IN_STOCK':
      return { ...state, inStock: action.payload }
    case 'SET_SORT':
      return { ...state, sort: action.payload }
    case 'CLEAR_FILTERS':
      return { ...initialState }
    case 'LOAD_FROM_URL':
      return { ...initialState, ...action.payload }
    default:
      return state
  }
}

interface FilterContextValue extends FilterState, FilterActions {}

const FilterContext = createContext<FilterContextValue | null>(null)

export function useFilters() {
  const context = useContext(FilterContext)
  if (!context) {
    throw new Error('useFilters must be used within a FilterProvider')
  }
  return context
}

function parseUrlParams(): FilterState {
  if (typeof window === 'undefined') return initialState

  const params = new URLSearchParams(window.location.search)
  const filters: FilterState = { ...initialState }

  if (params.has('category')) filters.category = params.get('category') || undefined
  if (params.has('search')) filters.search = params.get('search') || undefined
  if (params.has('minPrice')) filters.minPrice = Number(params.get('minPrice')) || undefined
  if (params.has('maxPrice')) filters.maxPrice = Number(params.get('maxPrice')) || undefined
  if (params.has('minRating')) filters.minRating = Number(params.get('minRating')) || undefined
  if (params.has('freeShipping')) filters.freeShipping = params.get('freeShipping') === 'true'
  if (params.has('onSale')) filters.onSale = params.get('onSale') === 'true'
  if (params.has('inStock')) filters.inStock = params.get('inStock') === 'true'
  if (params.has('sort')) filters.sort = (params.get('sort') as ProductSortOption | null) ?? 'relevance'

  return filters
}

function updateUrlParams(state: FilterState) {
  if (typeof window === 'undefined') return

  const params = new URLSearchParams()

  if (state.category) params.set('category', state.category)
  if (state.search) params.set('search', state.search)
  if (state.minPrice !== undefined) params.set('minPrice', state.minPrice.toString())
  if (state.maxPrice !== undefined) params.set('maxPrice', state.maxPrice.toString())
  if (state.minRating !== undefined) params.set('minRating', state.minRating.toString())
  if (state.freeShipping) params.set('freeShipping', 'true')
  if (state.onSale) params.set('onSale', 'true')
  if (state.inStock) params.set('inStock', 'true')
  if (state.sort && state.sort !== 'relevance') params.set('sort', state.sort)

  const newUrl = params.toString()
    ? `${window.location.pathname}?${params.toString()}`
    : window.location.pathname

  window.history.replaceState({}, '', newUrl)
}

export function FilterProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(filterReducer, initialState)

  // Load from URL on mount
  useEffect(() => {
    const urlFilters = parseUrlParams()
    dispatch({ type: 'LOAD_FROM_URL', payload: urlFilters })
  }, [])

  // Sync to URL on state change
  useEffect(() => {
    updateUrlParams(state)
  }, [state])

  const setCategory = useCallback((category?: string) => {
    dispatch({ type: 'SET_CATEGORY', payload: category })
  }, [])

  const setPriceRange = useCallback((min?: number, max?: number) => {
    dispatch({ type: 'SET_PRICE_RANGE', payload: { min, max } })
  }, [])

  const setMinRating = useCallback((rating?: number) => {
    dispatch({ type: 'SET_MIN_RATING', payload: rating })
  }, [])

  const setSearch = useCallback((search?: string) => {
    dispatch({ type: 'SET_SEARCH', payload: search })
  }, [])

  const setFreeShipping = useCallback((value: boolean) => {
    dispatch({ type: 'SET_FREE_SHIPPING', payload: value })
  }, [])

  const setOnSale = useCallback((value: boolean) => {
    dispatch({ type: 'SET_ON_SALE', payload: value })
  }, [])

  const setInStock = useCallback((value: boolean) => {
    dispatch({ type: 'SET_IN_STOCK', payload: value })
  }, [])

  const setSort = useCallback((sort: ProductSortOption) => {
    dispatch({ type: 'SET_SORT', payload: sort })
  }, [])

  const clearFilters = useCallback(() => {
    dispatch({ type: 'CLEAR_FILTERS' })
  }, [])

  const getActiveFilterCount = useCallback(() => {
    let count = 0
    if (state.category) count++
    if (state.minPrice !== undefined || state.maxPrice !== undefined) count++
    if (state.minRating !== undefined) count++
    if (state.freeShipping) count++
    if (state.onSale) count++
    if (state.inStock) count++
    return count
  }, [state])

  const value: FilterContextValue = {
    ...state,
    setCategory,
    setPriceRange,
    setMinRating,
    setSearch,
    setFreeShipping,
    setOnSale,
    setInStock,
    setSort,
    clearFilters,
    getActiveFilterCount,
  }

  return <FilterContext.Provider value={value}>{children}</FilterContext.Provider>
}
