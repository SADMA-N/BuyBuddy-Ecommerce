import * as React from 'react'
import { useState } from 'react'
import { ChevronRight, Heart, Home, Menu, ShoppingCart, User, X } from 'lucide-react'
import * as Icons from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useCategories } from '../../hooks/useCategories'
import { useCart } from '../../contexts/CartContext'
import { useWishlist } from '../../contexts/WishlistContext'
import { Button } from '../ui/button'
import { cn } from '../../lib/utils'

interface MobileNavProps {
  onCategorySelect?: (categoryId: string) => void
  onNavigate?: (path: string) => void
}

export function MobileNav({ onCategorySelect, onNavigate }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null)
  const { data: categories } = useCategories()
  const { totalItems: cartCount } = useCart()
  const { count: wishlistCount } = useWishlist()

  const getIconComponent = (iconName: string) => {
    const IconComponent = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }> | undefined>)[iconName]
    return IconComponent ? <IconComponent className="h-5 w-5" /> : null
  }

  const handleCategoryClick = (categoryId: string) => {
    onCategorySelect?.(categoryId)
    setIsOpen(false)
  }

  const toggleCategory = (categoryId: string) => {
    setExpandedCategory(expandedCategory === categoryId ? null : categoryId)
  }

  return (
    <>
      {/* Menu trigger button */}
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden"
        onClick={() => setIsOpen(true)}
        aria-label="Open menu"
      >
        <Menu className="h-6 w-6" />
      </Button>

      {/* Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 md:hidden"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Slide-out panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 left-0 h-full w-80 max-w-[85vw] bg-background z-50 shadow-xl md:hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <span className="text-lg font-bold text-primary">BuyBuddy</span>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            {/* Navigation */}
            <div className="overflow-y-auto h-[calc(100%-64px)]">
              {/* Quick links */}
              <div className="p-4 border-b border-border">
                <nav className="space-y-1">
                  <button
                    onClick={() => {
                      onNavigate?.('/')
                      setIsOpen(false)
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted transition-colors"
                  >
                    <Home className="h-5 w-5" />
                    <span>Home</span>
                  </button>
                  <button
                    onClick={() => {
                      onNavigate?.('/wishlist')
                      setIsOpen(false)
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted transition-colors"
                  >
                    <Heart className="h-5 w-5" />
                    <span>Wishlist</span>
                    {wishlistCount > 0 && (
                      <span className="ml-auto bg-primary text-primary-foreground text-xs rounded-full px-2 py-0.5">
                        {wishlistCount}
                      </span>
                    )}
                  </button>
                  <button
                    onClick={() => {
                      onNavigate?.('/cart')
                      setIsOpen(false)
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted transition-colors"
                  >
                    <ShoppingCart className="h-5 w-5" />
                    <span>Cart</span>
                    {cartCount > 0 && (
                      <span className="ml-auto bg-primary text-primary-foreground text-xs rounded-full px-2 py-0.5">
                        {cartCount}
                      </span>
                    )}
                  </button>
                  <button
                    onClick={() => {
                      onNavigate?.('/account')
                      setIsOpen(false)
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted transition-colors"
                  >
                    <User className="h-5 w-5" />
                    <span>Account</span>
                  </button>
                </nav>
              </div>

              {/* Categories */}
              <div className="p-4">
                <h3 className="text-sm font-semibold text-muted-foreground mb-2 px-3">
                  Categories
                </h3>
                <nav className="space-y-1">
                  {categories?.map((category) => (
                    <div key={category.id}>
                      <button
                        onClick={() => toggleCategory(category.id)}
                        className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-muted transition-colors"
                      >
                        {getIconComponent(category.icon)}
                        <span className="flex-1 text-left">{category.name}</span>
                        <ChevronRight
                          className={cn(
                            'h-4 w-4 transition-transform',
                            expandedCategory === category.id && 'rotate-90'
                          )}
                        />
                      </button>
                      <AnimatePresence>
                        {expandedCategory === category.id && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="pl-11 py-1 space-y-1">
                              <button
                                onClick={() => handleCategoryClick(category.id)}
                                className="w-full text-left px-3 py-1.5 text-sm text-primary hover:bg-muted rounded transition-colors"
                              >
                                View All
                              </button>
                              {category.subcategories.map((sub) => (
                                <button
                                  key={sub.id}
                                  onClick={() => handleCategoryClick(sub.id)}
                                  className="w-full text-left px-3 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground rounded transition-colors"
                                >
                                  {sub.name}
                                </button>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </nav>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
