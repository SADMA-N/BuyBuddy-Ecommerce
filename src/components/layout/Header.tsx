import * as React from 'react'
import { Link } from '@tanstack/react-router'
import { Heart, ShoppingCart, User } from 'lucide-react'
import { useCart } from '../../contexts/CartContext'
import { useWishlist } from '../../contexts/WishlistContext'
import { Button } from '../ui/button'
import { cn } from '../../lib/utils'
import { ThemeToggle } from './ThemeToggle'
import { SearchBar } from './SearchBar'
import { MegaMenu } from './MegaMenu'
import { MobileNav } from './MobileNav'

interface HeaderProps {
  className?: string
  onProductSelect?: (productId: string) => void
  onCategorySelect?: (categoryId: string) => void
}

export function Header({ className, onProductSelect, onCategorySelect }: HeaderProps) {
  const { totalItems: cartCount } = useCart()
  const { count: wishlistCount } = useWishlist()

  const handleCategorySelect = (categoryId: string) => {
    onCategorySelect?.(categoryId)
    // Navigate to homepage with category filter
    window.location.href = `/?category=${categoryId}`
  }

  return (
    <header className={cn('sticky top-0 z-40 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border', className)}>
      <div className="container mx-auto px-4">
        {/* Top bar - visible on desktop */}
        <div className="hidden md:flex items-center justify-between py-2 text-sm border-b border-border/50">
          <div className="flex items-center gap-4 text-muted-foreground">
            <span>Free shipping on orders over ৳999</span>
            <span>|</span>
            <span>24/7 Customer Support</span>
          </div>
          <div className="flex items-center gap-4 text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Track Order</a>
            <span>|</span>
            <a href="#" className="hover:text-foreground transition-colors">Help</a>
          </div>
        </div>

        {/* Main header */}
        <div className="flex items-center justify-between gap-4 py-3">
          {/* Mobile nav + Logo */}
          <div className="flex items-center gap-2">
            <MobileNav
              onCategorySelect={handleCategorySelect}
              onNavigate={(path) => (window.location.href = path)}
            />
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">B</span>
              </div>
              <span className="text-xl font-bold hidden sm:inline">
                <span className="text-primary">Buy</span>
                <span className="text-foreground">Buddy</span>
              </span>
            </Link>
          </div>

          {/* Search bar - hidden on mobile */}
          <div className="hidden md:flex flex-1 justify-center max-w-2xl mx-4">
            <SearchBar onProductSelect={onProductSelect} className="w-full" />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1 md:gap-2">
            <ThemeToggle />

            {/* Wishlist - hidden on mobile */}
            <Button variant="ghost" size="icon" className="relative hidden sm:flex">
              <Heart className="h-5 w-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-destructive text-destructive-foreground text-xs flex items-center justify-center">
                  {wishlistCount > 99 ? '99+' : wishlistCount}
                </span>
              )}
              <span className="sr-only">Wishlist ({wishlistCount} items)</span>
            </Button>

            {/* Cart */}
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
              <span className="sr-only">Cart ({cartCount} items)</span>
            </Button>

            {/* Account - hidden on mobile */}
            <Button variant="ghost" size="icon" className="hidden sm:flex">
              <User className="h-5 w-5" />
              <span className="sr-only">Account</span>
            </Button>
          </div>
        </div>

        {/* Mobile search bar */}
        <div className="md:hidden pb-3">
          <SearchBar onProductSelect={onProductSelect} />
        </div>

        {/* Categories nav - visible on desktop */}
        <nav className="hidden md:flex items-center gap-6 py-2 text-sm">
          <MegaMenu onCategorySelect={handleCategorySelect} />
          <a href="/?onSale=true" className="text-muted-foreground hover:text-foreground transition-colors">
            Deals
          </a>
          <a href="/?sort=created_desc" className="text-muted-foreground hover:text-foreground transition-colors">
            New Arrivals
          </a>
          <a href="/?sort=sales_desc" className="text-muted-foreground hover:text-foreground transition-colors">
            Best Sellers
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Header
