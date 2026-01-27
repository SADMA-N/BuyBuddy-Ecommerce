import { useQuery } from '@tanstack/react-query'
import { productService } from '../mock/services/product.service'
import type { PaginatedProducts, ProductFilters } from '../types/product'

export const productKeys = {
  all: ['products'] as const,
  lists: () => [...productKeys.all, 'list'] as const,
  list: (filters: ProductFilters) => [...productKeys.lists(), filters] as const,
  details: () => [...productKeys.all, 'detail'] as const,
  detail: (id: string) => [...productKeys.details(), id] as const,
  slug: (slug: string) => [...productKeys.all, 'slug', slug] as const,
  search: (query: string) => [...productKeys.all, 'search', query] as const,
  related: (id: string) => [...productKeys.all, 'related', id] as const,
}

export function useProducts(filters: ProductFilters = {}) {
  return useQuery<PaginatedProducts>({
    queryKey: productKeys.list(filters),
    queryFn: () => productService.getProducts(filters),
  })
}

export function useProductSearch(query: string, enabled = true) {
  return useQuery({
    queryKey: productKeys.search(query),
    queryFn: () => productService.searchProducts(query),
    enabled: enabled && query.length >= 2,
    staleTime: 1000 * 60, // 1 minute
  })
}
