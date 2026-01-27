import { useInfiniteQuery } from '@tanstack/react-query'
import { productService } from '../mock/services/product.service'
import type { PaginatedProducts, ProductFilters } from '../types/product'

export const infiniteProductKeys = {
  all: ['infinite-products'] as const,
  list: (filters: Omit<ProductFilters, 'page'>) =>
    [...infiniteProductKeys.all, filters] as const,
}

export function useInfiniteProducts(filters: Omit<ProductFilters, 'page'> = {}) {
  return useInfiniteQuery<PaginatedProducts>({
    queryKey: infiniteProductKeys.list(filters),
    queryFn: ({ pageParam }) =>
      productService.getProducts({ ...filters, page: pageParam as number }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.hasMore ? lastPage.page + 1 : undefined,
    getPreviousPageParam: (firstPage) =>
      firstPage.page > 1 ? firstPage.page - 1 : undefined,
  })
}
