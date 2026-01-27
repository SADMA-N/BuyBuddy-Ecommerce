import * as React from 'react'
import { useRef } from 'react'
import { ChevronLeft, ChevronRight, Flame } from 'lucide-react'
import { useTodayDeals } from '../../hooks/useTodayDeals'
import { Button } from '../ui/button'
import { Skeleton } from '../ui/skeleton'
import { cn } from '../../lib/utils'
import { CountdownTimer } from './CountdownTimer'
import { DealCard } from './DealCard'

interface DealsSectionProps {
  onProductClick?: (productId: string) => void
  className?: string
}

export function DealsSection({ onProductClick, className }: DealsSectionProps) {
  const { data: deals, isLoading } = useTodayDeals()
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollContainerRef.current) return

    const scrollAmount = 220 // Card width + gap
    const newScrollLeft =
      direction === 'left'
        ? scrollContainerRef.current.scrollLeft - scrollAmount
        : scrollContainerRef.current.scrollLeft + scrollAmount

    scrollContainerRef.current.scrollTo({
      left: newScrollLeft,
      behavior: 'smooth',
    })
  }

  return (
    <section className={cn('py-6 md:py-8', className)}>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-destructive/10 rounded-lg">
            <Flame className="h-6 w-6 text-destructive" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-bold">Today's Deals</h2>
            <p className="text-sm text-muted-foreground">
              Unbeatable prices, limited time!
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-sm text-muted-foreground">Ends in:</div>
          <CountdownTimer />
        </div>
      </div>

      {/* Deals carousel */}
      <div className="relative group">
        {/* Scroll buttons */}
        <Button
          variant="secondary"
          size="icon"
          className="absolute -left-2 md:-left-4 top-1/2 -translate-y-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hidden md:flex"
          onClick={() => scroll('left')}
          aria-label="Scroll left"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>

        <Button
          variant="secondary"
          size="icon"
          className="absolute -right-2 md:-right-4 top-1/2 -translate-y-1/2 z-10 opacity-0 group-hover:opacity-100 transition-opacity shadow-lg hidden md:flex"
          onClick={() => scroll('right')}
          aria-label="Scroll right"
        >
          <ChevronRight className="h-5 w-5" />
        </Button>

        {/* Scrollable container */}
        <div
          ref={scrollContainerRef}
          className="flex gap-4 overflow-x-auto scrollbar-hide pb-2 -mx-4 px-4"
        >
          {isLoading ? (
            // Loading skeletons
            Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-[160px] md:w-[200px] space-y-2"
              >
                <Skeleton className="aspect-square rounded-xl" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-8 w-full" />
              </div>
            ))
          ) : deals && deals.length > 0 ? (
            deals.map((product) => (
              <DealCard
                key={product.id}
                product={product}
                onProductClick={onProductClick}
              />
            ))
          ) : (
            <div className="w-full py-8 text-center text-muted-foreground">
              No deals available at the moment
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
