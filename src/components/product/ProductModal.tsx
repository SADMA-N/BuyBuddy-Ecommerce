import * as React from 'react'
import { useEffect, useState } from 'react'
import { Heart, RotateCcw, Shield, ShoppingCart, Star, Truck } from 'lucide-react'
import { useProduct } from '../../hooks/useProduct'
import { useCart } from '../../contexts/CartContext'
import { useWishlist } from '../../contexts/WishlistContext'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '../ui/dialog'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { Skeleton } from '../ui/skeleton'
import { formatBDT } from '../../lib/currency'
import { cn } from '../../lib/utils'
import { ImageGallery } from './ImageGallery'
import { VariantSelector } from './VariantSelector'
import { QuantitySelector } from './QuantitySelector'
import type { SelectedVariant } from '../../types/cart'

interface ProductModalProps {
  productId: string | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ProductModal({ productId, open, onOpenChange }: ProductModalProps) {
  const { data: product, isLoading } = useProduct(productId || '')
  const { addItem } = useCart()
  const { toggleItem, isInWishlist } = useWishlist()

  const [quantity, setQuantity] = useState(1)
  const [selectedColor, setSelectedColor] = useState<string>()
  const [selectedSize, setSelectedSize] = useState<string>()

  // Reset state when product changes
  useEffect(() => {
    setQuantity(1)
    setSelectedColor(undefined)
    setSelectedSize(undefined)
  }, [productId])

  const handleAddToCart = () => {
    if (!product) return

    const variants: Array<SelectedVariant> = []
    if (selectedColor) {
      const colorVariant = product.variants.find(
        (v) => v.type === 'color' && v.value === selectedColor
      )
      if (colorVariant) {
        variants.push({
          type: 'color',
          variantId: colorVariant.id,
          value: selectedColor,
        })
      }
    }
    if (selectedSize) {
      const sizeVariant = product.variants.find(
        (v) => v.type === 'size' && v.value === selectedSize
      )
      if (sizeVariant) {
        variants.push({
          type: 'size',
          variantId: sizeVariant.id,
          value: selectedSize,
        })
      }
    }

    addItem(product, quantity, variants)
    onOpenChange(false)
  }

  const handleToggleWishlist = () => {
    if (!product) return
    toggleItem(product)
  }

  const isFavorite = product ? isInWishlist(product.id) : false
  const hasColorVariants = product?.variants.some((v) => v.type === 'color')
  const hasSizeVariants = product?.variants.some((v) => v.type === 'size')

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-0">
        {isLoading || !product ? (
          <div className="p-6 grid md:grid-cols-2 gap-6">
            <Skeleton className="aspect-square rounded-xl" />
            <div className="space-y-4">
              <Skeleton className="h-8 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-6 w-1/3" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-0">
            {/* Image Gallery */}
            <div className="p-4 md:p-6 border-b md:border-b-0 md:border-r border-border">
              <ImageGallery images={product.images} />
            </div>

            {/* Product Info */}
            <div className="p-4 md:p-6 space-y-4">
              <DialogHeader className="text-left">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">
                      {product.vendor.name}
                      {product.vendor.isVerified && (
                        <span className="text-primary ml-1">✓</span>
                      )}
                    </p>
                    <DialogTitle className="text-xl md:text-2xl">
                      {product.title}
                    </DialogTitle>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={handleToggleWishlist}
                    className={cn(isFavorite && 'text-destructive')}
                  >
                    <Heart className={cn('h-5 w-5', isFavorite && 'fill-current')} />
                  </Button>
                </div>
              </DialogHeader>

              {/* Rating */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-warning text-warning" />
                  <span className="font-medium">{product.rating.average}</span>
                </div>
                <span className="text-muted-foreground">
                  ({product.rating.count.toLocaleString()} reviews)
                </span>
                {product.badges.length > 0 && (
                  <div className="flex gap-1">
                    {product.badges.map((badge) => (
                      <Badge key={badge} variant={badge === 'choice' ? 'choice' : 'secondary'}>
                        {badge.replace('_', ' ')}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-bold text-primary">
                  {formatBDT(product.pricing.currentPrice)}
                </span>
                {product.pricing.discountPercentage > 0 && (
                  <>
                    <span className="text-lg text-muted-foreground line-through">
                      {formatBDT(product.pricing.originalPrice)}
                    </span>
                    <Badge variant="discount">
                      -{product.pricing.discountPercentage}%
                    </Badge>
                  </>
                )}
              </div>

              {/* Description */}
              <p className="text-sm text-muted-foreground">
                {product.descriptionShort}
              </p>

              {/* Variants */}
              <div className="space-y-4 py-2">
                {hasColorVariants && (
                  <VariantSelector
                    variants={product.variants}
                    type="color"
                    selectedValue={selectedColor}
                    onSelect={setSelectedColor}
                  />
                )}
                {hasSizeVariants && (
                  <VariantSelector
                    variants={product.variants}
                    type="size"
                    selectedValue={selectedSize}
                    onSelect={setSelectedSize}
                  />
                )}
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium">Quantity:</span>
                <QuantitySelector
                  value={quantity}
                  max={product.stock}
                  onChange={setQuantity}
                />
                {product.stockStatus === 'low_stock' && (
                  <span className="text-sm text-warning">
                    Only {product.stock} left
                  </span>
                )}
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <Button
                  size="lg"
                  className="flex-1"
                  onClick={handleAddToCart}
                  disabled={product.stockStatus === 'out_of_stock'}
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Add to Cart
                </Button>
                <Button size="lg" variant="secondary" className="flex-1">
                  Buy Now
                </Button>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-border">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Truck className="h-4 w-4 text-primary" />
                  <span>
                    {product.shipping.freeShipping
                      ? 'Free Shipping'
                      : `${product.shipping.estimatedDays} days delivery`}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Shield className="h-4 w-4 text-primary" />
                  <span>{product.warranty}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <RotateCcw className="h-4 w-4 text-primary" />
                  <span>{product.returnPolicy}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
