import * as React from 'react'
import { Heart } from 'lucide-react'
import { useCart } from '../../contexts/CartContext'
import { useWishlist } from '../../contexts/WishlistContext'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { formatBDT } from '../../lib/currency'
import { cn } from '../../lib/utils'
import type { Product } from '../../types/product'

interface DealCardProps {
  product: Product
  onProductClick?: (productId: string) => void
  className?: string
}

export function DealCard({ product, onProductClick, className }: DealCardProps) {
  const { addItem } = useCart()
  const { toggleItem, isInWishlist } = useWishlist()
  const isFavorite = isInWishlist(product.id)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation()
    addItem(product, 1)
  }

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation()
    toggleItem(product)
  }

  return (
    <div
      className={cn(
        'flex-shrink-0 w-[160px] md:w-[200px] bg-card rounded-xl border border-border overflow-hidden cursor-pointer hover:shadow-card-hover transition-shadow',
        className
      )}
      onClick={() => onProductClick?.(product.id)}
    >
      {/* Image container */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={product.images[0]?.url}
          alt={product.title}
          className="w-full h-full object-cover transition-transform hover:scale-105"
        />

        {/* Discount badge */}
        <Badge variant="discount" className="absolute top-2 left-2">
          -{product.pricing.discountPercentage}%
        </Badge>

        {/* Favorite button */}
        <button
          onClick={handleToggleFavorite}
          className={cn(
            'absolute top-2 right-2 p-1.5 rounded-full bg-white/80 hover:bg-white transition-colors',
            isFavorite && 'text-destructive'
          )}
          aria-label={isFavorite ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart className={cn('h-4 w-4', isFavorite && 'fill-current')} />
        </button>
      </div>

      {/* Content */}
      <div className="p-3">
        <h3 className="text-sm font-medium line-clamp-2 mb-2 h-10">
          {product.title}
        </h3>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-lg font-bold text-primary">
            {formatBDT(product.pricing.currentPrice)}
          </span>
          <span className="text-sm text-muted-foreground line-through">
            {formatBDT(product.pricing.originalPrice)}
          </span>
        </div>

        {/* Add to cart */}
        <Button
          size="sm"
          variant="outline"
          className="w-full"
          onClick={handleAddToCart}
        >
          Add to Cart
        </Button>
      </div>
    </div>
  )
}
