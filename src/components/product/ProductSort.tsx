import * as React from 'react'
import { useFilters } from '../../contexts/FilterContext'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select'
import type { ProductSortOption } from '../../types/product'

const sortOptions: Array<{ value: ProductSortOption; label: string }> = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'rating_desc', label: 'Top Rated' },
  { value: 'created_desc', label: 'Newest' },
  { value: 'sales_desc', label: 'Best Selling' },
  { value: 'discount_desc', label: 'Biggest Discount' },
]

interface ProductSortProps {
  className?: string
}

export function ProductSort({ className }: ProductSortProps) {
  const { sort, setSort } = useFilters()

  return (
    <div className={className}>
      <Select value={sort} onValueChange={(value) => setSort(value as ProductSortOption)}>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Sort by" />
        </SelectTrigger>
        <SelectContent>
          {sortOptions.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
