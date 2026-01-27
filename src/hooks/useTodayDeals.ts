import { useQuery } from '@tanstack/react-query'
import { productService } from '../mock/services/product.service'
import type { Product } from '../types/product'

export const dealKeys = {
  all: ['deals'] as const,
  today: () => [...dealKeys.all, 'today'] as const,
}

export function useTodayDeals() {
  return useQuery<Array<Product>>({
    queryKey: dealKeys.today(),
    queryFn: () => productService.getTodaysDeals(),
    staleTime: 1000 * 60 * 5, // 5 minutes
  })
}
