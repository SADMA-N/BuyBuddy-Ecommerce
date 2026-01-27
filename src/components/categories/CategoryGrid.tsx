import * as React from 'react'
import { useCategories } from '../../hooks/useCategories'
import { Skeleton } from '../ui/skeleton'
import { cn } from '../../lib/utils'
import { CategoryIcon } from './CategoryIcon'

interface CategoryGridProps {
  onCategorySelect?: (categoryId: string) => void
  className?: string
}

export function CategoryGrid({ onCategorySelect, className }: CategoryGridProps) {
  const { data: categories, isLoading } = useCategories()

  if (isLoading) {
    return (
      <section className={cn('py-6 md:py-8', className)}>
        <div className="mb-4">
          <Skeleton className="h-8 w-48" />
        </div>
        <div className="grid grid-cols-4 md:grid-cols-5 lg:grid-cols-10 gap-2 md:gap-4">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="flex flex-col items-center gap-2 p-3 md:p-4">
              <Skeleton className="w-12 h-12 md:w-14 md:h-14 rounded-full" />
              <Skeleton className="h-4 w-16" />
            </div>
          ))}
        </div>
      </section>
    )
  }

  if (!categories || categories.length === 0) {
    return null
  }

  return (
    <section className={cn('py-6 md:py-8', className)}>
      <h2 className="text-xl md:text-2xl font-bold mb-4">Shop by Category</h2>
      <div className="grid grid-cols-4 md:grid-cols-5 lg:grid-cols-10 gap-2 md:gap-4">
        {categories.map((category) => (
          <CategoryIcon
            key={category.id}
            category={category}
            onClick={onCategorySelect}
          />
        ))}
      </div>
    </section>
  )
}
