import * as React from 'react'
import { X } from 'lucide-react'
import { useFilters } from '../../contexts/FilterContext'
import { useCategories } from '../../hooks/useCategories'
import { Button } from '../ui/button'
import { Checkbox, CheckboxWithLabel } from '../ui/checkbox'
import { Slider } from '../ui/slider'
import { Input } from '../ui/input'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion'
import { Badge } from '../ui/badge'
import { formatBDT } from '../../lib/currency'
import { cn } from '../../lib/utils'

interface ProductFiltersProps {
  className?: string
}

export function ProductFilters({ className }: ProductFiltersProps) {
  const {
    category,
    minPrice,
    maxPrice,
    minRating,
    freeShipping,
    onSale,
    inStock,
    setCategory,
    setPriceRange,
    setMinRating,
    setFreeShipping,
    setOnSale,
    setInStock,
    clearFilters,
    getActiveFilterCount,
  } = useFilters()

  const { data: categories } = useCategories()
  const [localMinPrice, setLocalMinPrice] = React.useState(minPrice?.toString() || '')
  const [localMaxPrice, setLocalMaxPrice] = React.useState(maxPrice?.toString() || '')

  const activeCount = getActiveFilterCount()

  const handlePriceRangeChange = (values: Array<number>) => {
    setLocalMinPrice(values[0].toString())
    setLocalMaxPrice(values[1].toString())
  }

  const handlePriceApply = () => {
    const min = localMinPrice ? Number(localMinPrice) : undefined
    const max = localMaxPrice ? Number(localMaxPrice) : undefined
    setPriceRange(min, max)
  }

  const ratingOptions = [
    { value: 4, label: '4 stars & up' },
    { value: 3, label: '3 stars & up' },
    { value: 2, label: '2 stars & up' },
  ]

  return (
    <aside className={cn('w-full space-y-4', className)}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Filters</h3>
        {activeCount > 0 && (
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            Clear all
            <Badge variant="secondary" className="ml-2">
              {activeCount}
            </Badge>
          </Button>
        )}
      </div>

      <Accordion type="multiple" defaultValue={['categories', 'price', 'rating', 'options']}>
        {/* Categories */}
        <AccordionItem value="categories">
          <AccordionTrigger>Categories</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              <button
                onClick={() => setCategory(undefined)}
                className={cn(
                  'w-full text-left px-2 py-1.5 rounded text-sm hover:bg-muted transition-colors',
                  !category && 'bg-muted font-medium'
                )}
              >
                All Categories
              </button>
              {categories?.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={cn(
                    'w-full text-left px-2 py-1.5 rounded text-sm hover:bg-muted transition-colors flex items-center justify-between',
                    category === cat.id && 'bg-muted font-medium'
                  )}
                >
                  <span>{cat.name}</span>
                  <span className="text-xs text-muted-foreground">
                    ({cat.productCount})
                  </span>
                </button>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Price Range */}
        <AccordionItem value="price">
          <AccordionTrigger>Price Range</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4">
              <Slider
                defaultValue={[0, 50000]}
                max={50000}
                step={500}
                onValueChange={handlePriceRangeChange}
              />
              <div className="flex items-center gap-2">
                <Input
                  type="number"
                  placeholder="Min"
                  value={localMinPrice}
                  onChange={(e) => setLocalMinPrice(e.target.value)}
                  className="text-sm"
                />
                <span className="text-muted-foreground">-</span>
                <Input
                  type="number"
                  placeholder="Max"
                  value={localMaxPrice}
                  onChange={(e) => setLocalMaxPrice(e.target.value)}
                  className="text-sm"
                />
              </div>
              <Button size="sm" onClick={handlePriceApply} className="w-full">
                Apply
              </Button>
              {(minPrice !== undefined || maxPrice !== undefined) && (
                <p className="text-xs text-muted-foreground">
                  Current: {formatBDT(minPrice || 0)} - {formatBDT(maxPrice || 50000)}
                </p>
              )}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Rating */}
        <AccordionItem value="rating">
          <AccordionTrigger>Rating</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              {ratingOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setMinRating(minRating === option.value ? undefined : option.value)}
                  className={cn(
                    'w-full text-left px-2 py-1.5 rounded text-sm hover:bg-muted transition-colors flex items-center gap-2',
                    minRating === option.value && 'bg-muted font-medium'
                  )}
                >
                  <span className="text-warning">{'★'.repeat(option.value)}{'☆'.repeat(5 - option.value)}</span>
                  <span>{option.label}</span>
                </button>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Options */}
        <AccordionItem value="options">
          <AccordionTrigger>Options</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3">
              <CheckboxWithLabel
                label="Free Shipping"
                checked={freeShipping}
                onCheckedChange={(checked) => setFreeShipping(checked as boolean)}
              />
              <CheckboxWithLabel
                label="On Sale"
                checked={onSale}
                onCheckedChange={(checked) => setOnSale(checked as boolean)}
              />
              <CheckboxWithLabel
                label="In Stock"
                checked={inStock}
                onCheckedChange={(checked) => setInStock(checked as boolean)}
              />
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </aside>
  )
}
