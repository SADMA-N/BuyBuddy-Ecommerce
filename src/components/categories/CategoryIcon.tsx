import * as React from 'react'
import * as Icons from 'lucide-react'
import { cn } from '../../lib/utils'
import type { Category } from '../../types/category'

interface CategoryIconProps {
  category: Category
  onClick?: (categoryId: string) => void
  className?: string
}

export function CategoryIcon({ category, onClick, className }: CategoryIconProps) {
  const IconComponent = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }> | undefined>)[category.icon]

  return (
    <button
      onClick={() => onClick?.(category.id)}
      className={cn(
        'flex flex-col items-center gap-2 p-3 md:p-4 rounded-xl bg-card border border-border hover:border-primary hover:shadow-card-hover transition-all group cursor-pointer',
        className
      )}
    >
      <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
        {IconComponent ? (
          <IconComponent className="h-6 w-6 md:h-7 md:w-7 text-muted-foreground group-hover:text-primary transition-colors" />
        ) : (
          <span className="text-lg font-bold text-muted-foreground">
            {category.name.charAt(0)}
          </span>
        )}
      </div>
      <span className="text-xs md:text-sm font-medium text-center line-clamp-2">
        {category.name}
      </span>
    </button>
  )
}
