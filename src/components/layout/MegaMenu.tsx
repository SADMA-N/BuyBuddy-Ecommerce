import * as React from 'react'
import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import * as Icons from 'lucide-react'
import { useCategories } from '../../hooks/useCategories'
import { Button } from '../ui/button'
import { cn } from '../../lib/utils'

interface MegaMenuProps {
  onCategorySelect?: (categoryId: string) => void
}

export function MegaMenu({ onCategorySelect }: MegaMenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const { data: categories } = useCategories()

  const handleCategoryClick = (categoryId: string) => {
    onCategorySelect?.(categoryId)
    setIsOpen(false)
  }

  const getIconComponent = (iconName: string) => {
    const IconComponent = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }> | undefined>)[iconName]
    return IconComponent ? <IconComponent className="h-5 w-5" /> : null
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => {
        setIsOpen(false)
        setActiveCategory(null)
      }}
    >
      <Button variant="ghost" className="gap-2">
        <span>Categories</span>
        <ChevronDown
          className={cn('h-4 w-4 transition-transform', isOpen && 'rotate-180')}
        />
      </Button>

      {isOpen && categories && (
        <div className="absolute top-full left-0 mt-1 bg-popover border border-border rounded-lg shadow-lg z-50 flex">
          {/* Categories list */}
          <div className="w-56 border-r border-border py-2">
            {categories.map((category) => (
              <button
                key={category.id}
                className={cn(
                  'w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-muted transition-colors',
                  activeCategory === category.id && 'bg-muted'
                )}
                onMouseEnter={() => setActiveCategory(category.id)}
                onClick={() => handleCategoryClick(category.id)}
              >
                {getIconComponent(category.icon)}
                <span className="text-sm">{category.name}</span>
                <ChevronDown className="h-4 w-4 ml-auto -rotate-90" />
              </button>
            ))}
          </div>

          {/* Subcategories panel */}
          {activeCategory && (
            <div className="w-64 p-4">
              {categories
                .find((c) => c.id === activeCategory)
                ?.subcategories.map((sub) => (
                  <button
                    key={sub.id}
                    className="w-full text-left px-3 py-2 text-sm hover:bg-muted rounded-md transition-colors"
                    onClick={() => handleCategoryClick(sub.id)}
                  >
                    {sub.name}
                  </button>
                ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
