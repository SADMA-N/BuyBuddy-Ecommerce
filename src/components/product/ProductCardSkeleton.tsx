import * as React from 'react'
import { Skeleton } from '../ui/skeleton'
import { cn } from '../../lib/utils'

interface ProductCardSkeletonProps {
  className?: string
}

export function ProductCardSkeleton({ className }: ProductCardSkeletonProps) {
  return (
    <div className={cn('rounded-xl border border-border overflow-hidden', className)}>
      {/* Image */}
      <Skeleton className="aspect-square" />

      {/* Content */}
      <div className="p-3 md:p-4 space-y-2">
        {/* Vendor */}
        <Skeleton className="h-3 w-20" />

        {/* Title */}
        <div className="space-y-1">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </div>

        {/* Rating */}
        <Skeleton className="h-4 w-24" />

        {/* Price */}
        <div className="flex items-center gap-2">
          <Skeleton className="h-6 w-20" />
          <Skeleton className="h-4 w-16" />
        </div>

        {/* Shipping */}
        <Skeleton className="h-3 w-28" />
      </div>
    </div>
  )
}
