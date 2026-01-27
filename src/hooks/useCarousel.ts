import { useQuery } from '@tanstack/react-query'
import { productService } from '../mock/services/product.service'
import type { CarouselSlide } from '../types/carousel'

export const carouselKeys = {
  all: ['carousel'] as const,
  slides: () => [...carouselKeys.all, 'slides'] as const,
}

export function useCarouselSlides() {
  return useQuery<Array<CarouselSlide>>({
    queryKey: carouselKeys.slides(),
    queryFn: () => productService.getCarouselSlides(),
    staleTime: 1000 * 60 * 5, // 5 minutes
  })
}
