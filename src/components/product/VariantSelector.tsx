import * as React from 'react'
import { cn } from '../../lib/utils'
import type { ProductVariant } from '../../types/product'

interface VariantSelectorProps {
  variants: Array<ProductVariant>
  type: 'color' | 'size' | 'material'
  selectedValue?: string
  onSelect: (value: string) => void
  className?: string
}

export function VariantSelector({
  variants,
  type,
  selectedValue,
  onSelect,
  className,
}: VariantSelectorProps) {
  const filteredVariants = variants.filter((v) => v.type === type)

  if (filteredVariants.length === 0) return null

  const label = type.charAt(0).toUpperCase() + type.slice(1)

  if (type === 'color') {
    return (
      <div className={cn('space-y-2', className)}>
        <label className="text-sm font-medium">{label}</label>
        <div className="flex flex-wrap gap-2">
          {filteredVariants.map((variant) => (
            <button
              key={variant.id}
              onClick={() => onSelect(variant.value)}
              disabled={variant.stock === 0}
              className={cn(
                'w-8 h-8 rounded-full border-2 transition-all',
                selectedValue === variant.value
                  ? 'border-primary ring-2 ring-primary ring-offset-2'
                  : 'border-muted hover:border-muted-foreground',
                variant.stock === 0 && 'opacity-50 cursor-not-allowed'
              )}
              style={{ backgroundColor: variant.value.toLowerCase() }}
              title={`${variant.value}${variant.stock === 0 ? ' (Out of stock)' : ''}`}
            />
          ))}
        </div>
        {selectedValue && (
          <p className="text-sm text-muted-foreground">Selected: {selectedValue}</p>
        )}
      </div>
    )
  }

  return (
    <div className={cn('space-y-2', className)}>
      <label className="text-sm font-medium">{label}</label>
      <div className="flex flex-wrap gap-2">
        {filteredVariants.map((variant) => (
          <button
            key={variant.id}
            onClick={() => onSelect(variant.value)}
            disabled={variant.stock === 0}
            className={cn(
              'px-4 py-2 text-sm border rounded-lg transition-colors',
              selectedValue === variant.value
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border hover:border-primary',
              variant.stock === 0 && 'opacity-50 cursor-not-allowed line-through'
            )}
          >
            {variant.value}
          </button>
        ))}
      </div>
    </div>
  )
}
