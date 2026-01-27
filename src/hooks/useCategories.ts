import { useQuery } from '@tanstack/react-query'
import { productService } from '../mock/services/product.service'
import type { Category } from '../types/category'

export const categoryKeys = {
  all: ['categories'] as const,
  lists: () => [...categoryKeys.all, 'list'] as const,
  detail: (id: string) => [...categoryKeys.all, 'detail', id] as const,
}

export function useCategories() {
  return useQuery<Array<Category>>({
    queryKey: categoryKeys.lists(),
    queryFn: () => productService.getCategories(),
    staleTime: 1000 * 60 * 10, // 10 minutes
  })
}

export function useCategory(id: string) {
  return useQuery<Category | null>({
    queryKey: categoryKeys.detail(id),
    queryFn: () => productService.getCategoryById(id),
    enabled: !!id,
  })
}
