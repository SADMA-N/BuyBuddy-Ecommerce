import * as React from 'react'
import { useCallback, useEffect, useRef } from 'react'
import { Loader2 } from 'lucide-react'
import { useInfiniteProducts } from '../../hooks/useInfiniteProducts'
import { cn } from '../../lib/utils'
import { ProductCard } from './ProductCard'
import { ProductCardSkeleton } from './ProductCardSkeleton'
import type { ProductFilters } from '../../types/product'

interface ProductGridProps {
  filters?: Omit<ProductFilters, 'page'>
  onProductClick?: (productId: string) => void
  className?: string
}

export function ProductGrid({ filters = {}, onProductClick, className }: ProductGridProps) {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
  } = useInfiniteProducts(filters)

  const loadMoreRef = useRef<HTMLDivElement>(null)

  // Intersection Observer for infinite scroll
  const handleObserver = useCallback(
    (entries: Array<IntersectionObserverEntry>) => {
      const [target] = entries
      if (target.isIntersecting && hasNextPage && !isFetchingNextPage) {
        fetchNextPage()
      }
    },
    [fetchNextPage, hasNextPage, isFetchingNextPage]
  )

  useEffect(() => {
    const element = loadMoreRef.current
    if (!element) return

    const observer = new IntersectionObserver(handleObserver, {
      root: null,
      rootMargin: '200px',
      threshold: 0,
    })

    observer.observe(element)
    return () => observer.disconnect()
  }, [handleObserver])

  if (isLoading) {
    return (
      <div className={cn('', className)}>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {Array.from({ length: 10 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      </div>
    )
  }

  if (isError) {
    return (
      <div className={cn('text-center py-12', className)}>
        <p className="text-destructive">Failed to load products. Please try again.</p>
      </div>
    )
  }

  const allProducts = data?.pages.flatMap((page) => page.products) ?? []

  if (allProducts.length === 0) {
    return (
      <div className={cn('text-center py-12', className)}>
        <p className="text-muted-foreground">No products found matching your criteria.</p>
      </div>
    )
  }

  return (
    <div className={cn('', className)}>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
        {allProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onProductClick={onProductClick}
          />
        ))}
      </div>

      {/* Load more trigger */}
      <div ref={loadMoreRef} className="h-10 mt-8">
        {isFetchingNextPage && (
          <div className="flex items-center justify-center gap-2 text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin" />
            <span>Loading more products...</span>
          </div>
        )}
        {!hasNextPage && allProducts.length > 0 && (
          <p className="text-center text-muted-foreground">
            You've reached the end of the list
          </p>
        )}
      </div>
    </div>
  )
}
