import { useQuery } from '@tanstack/react-query'
import { productService } from '../mock/services/product.service'
import { productKeys } from './useProducts'
import type { Product } from '../types/product'

export function useProduct(id: string) {
  return useQuery<Product | null>({
    queryKey: productKeys.detail(id),
    queryFn: () => productService.getProductById(id),
    enabled: !!id,
  })
}

export function useProductBySlug(slug: string) {
  return useQuery<Product | null>({
    queryKey: productKeys.slug(slug),
    queryFn: () => productService.getProductBySlug(slug),
    enabled: !!slug,
  })
}

export function useRelatedProducts(productId: string, limit = 8) {
  return useQuery<Array<Product>>({
    queryKey: productKeys.related(productId),
    queryFn: () => productService.getRelatedProducts(productId, limit),
    enabled: !!productId,
  })
}
