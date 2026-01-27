import * as React from 'react'
import { Heart, ShoppingCart, Star, Truck } from 'lucide-react'
import { useCart } from '../../contexts/CartContext'
import { useWishlist } from '../../contexts/WishlistContext'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { formatBDT } from '../../lib/currency'
import { cn } from '../../lib/utils'
import type { Product } from '../../types/product'

interface ProductCardProps {
  product: Product
  onProductClick?: (productId: string) => void
  className?: string
}

export function ProductCard({ product, onProductClick, className }: ProductCardProps) {
  const { addItem, isInCart } = useCart()
  const { toggleItem, isInWishlist } = useWishlist()
  const isFavorite = isInWishlist(product.id)
  const inCart = isInCart(product.id)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation()
    addItem(product, 1)
  }

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation()
    toggleItem(product)
  }

  const badgeVariant = (badge: string) => {
    switch (badge) {
      case 'choice':
        return 'choice'
      case 'top_seller':
        return 'top-seller'
      case 'new':
        return 'new'
      case 'verified':
        return 'verified'
      default:
        return 'default'
    }
  }

  return (
    <div
      className={cn(
        'group bg-card rounded-xl border border-border overflow-hidden cursor-pointer hover:shadow-card-hover transition-all',
        className
      )}
      onClick={() => onProductClick?.(product.id)}
    >
      {/* Image container */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        <img
          src={product.images[0]?.url}
          alt={product.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform group-hover:scale-105"
        />

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.pricing.discountPercentage > 0 && (
            <Badge variant="discount">
              -{product.pricing.discountPercentage}%
            </Badge>
          )}
          {product.badges.slice(0, 1).map((badge) => (
            <Badge key={badge} variant={badgeVariant(badge)}>
              {badge.replace('_', ' ')}
            </Badge>
          ))}
        </div>

        {/* Favorite button */}
        <button
          onClick={handleToggleFavorite}
          className={cn(
            'absolute top-2 right-2 p-2 rounded-full bg-white/80 hover:bg-white transition-colors shadow-sm',
            isFavorite && 'text-destructive'
          )}
          aria-label={isFavorite ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart className={cn('h-4 w-4', isFavorite && 'fill-current')} />
        </button>

        {/* Quick add button - visible on hover */}
        <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            size="sm"
            className="w-full"
            onClick={handleAddToCart}
            disabled={product.stockStatus === 'out_of_stock'}
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            {inCart ? 'Added' : 'Add to Cart'}
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-3 md:p-4">
        {/* Vendor */}
        <p className="text-xs text-muted-foreground mb-1 flex items-center gap-1">
          {product.vendor.name}
          {product.vendor.isVerified && (
            <span className="text-primary" title="Verified Seller">✓</span>
          )}
        </p>

        {/* Title */}
        <h3 className="text-sm font-medium line-clamp-2 mb-2 h-10 group-hover:text-primary transition-colors">
          {product.title}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          <Star className="h-3.5 w-3.5 fill-warning text-warning" />
          <span className="text-sm font-medium">{product.rating.average}</span>
          <span className="text-xs text-muted-foreground">
            ({product.rating.count.toLocaleString()})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-lg font-bold text-primary">
            {formatBDT(product.pricing.currentPrice)}
          </span>
          {product.pricing.discountPercentage > 0 && (
            <span className="text-sm text-muted-foreground line-through">
              {formatBDT(product.pricing.originalPrice)}
            </span>
          )}
        </div>

        {/* Shipping info */}
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          {product.shipping.freeShipping ? (
            <>
              <Truck className="h-3.5 w-3.5 text-success" />
              <span className="text-success font-medium">Free Shipping</span>
            </>
          ) : (
            <>
              <Truck className="h-3.5 w-3.5" />
              <span>+{formatBDT(product.shipping.cost)} shipping</span>
            </>
          )}
        </div>

        {/* Stock status */}
        {product.stockStatus === 'low_stock' && (
          <p className="text-xs text-warning mt-1">Only {product.stock} left</p>
        )}
        {product.stockStatus === 'out_of_stock' && (
          <p className="text-xs text-destructive mt-1">Out of stock</p>
        )}
      </div>
    </div>
  )
}
