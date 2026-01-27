import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { SlidersHorizontal } from 'lucide-react'
import { useFilters } from '../contexts/FilterContext'
import { HeroCarousel } from '../components/carousel/HeroCarousel'
import { DealsSection } from '../components/deals/DealsSection'
import { CategoryGrid } from '../components/categories/CategoryGrid'
import { ProductGrid } from '../components/product/ProductGrid'
import { ProductFilters } from '../components/product/ProductFilters'
import { ProductSort } from '../components/product/ProductSort'
import { MobileFilters } from '../components/product/MobileFilters'
import { ProductModal } from '../components/product/ProductModal'
import { Button } from '../components/ui/button'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const filters = useFilters()

  const handleProductClick = (productId: string) => {
    setSelectedProductId(productId)
    setIsModalOpen(true)
  }

  const handleCategorySelect = (categoryId: string) => {
    filters.setCategory(categoryId)
    // Scroll to products section
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
  }

  // Check if any filters are active (excluding sort)
  const hasActiveFilters = filters.category || filters.search || filters.minPrice !== undefined || filters.maxPrice !== undefined || filters.minRating !== undefined || filters.freeShipping || filters.onSale || filters.inStock

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Carousel - only show if no search/filters */}
      {!hasActiveFilters && (
        <section className="container mx-auto px-4 pt-4 md:pt-6">
          <HeroCarousel />
        </section>
      )}

      {/* Categories - only show if no search/filters */}
      {!hasActiveFilters && (
        <section className="container mx-auto px-4">
          <CategoryGrid onCategorySelect={handleCategorySelect} />
        </section>
      )}

      {/* Today's Deals - only show if no search/filters */}
      {!hasActiveFilters && (
        <section className="container mx-auto px-4">
          <DealsSection onProductClick={handleProductClick} />
        </section>
      )}

      {/* Products Section */}
      <section id="products" className="container mx-auto px-4 py-6 md:py-8">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl md:text-2xl font-bold">
              {filters.category
                ? `${filters.category.charAt(0).toUpperCase() + filters.category.slice(1).replace('-', ' ')} Products`
                : filters.search
                ? `Search results for "${filters.search}"`
                : 'All Products'}
            </h2>
            {hasActiveFilters && (
              <p className="text-sm text-muted-foreground mt-1">
                {filters.getActiveFilterCount()} filter(s) applied
                <Button
                  variant="link"
                  className="px-2 h-auto text-sm"
                  onClick={() => filters.clearFilters()}
                >
                  Clear all
                </Button>
              </p>
            )}
          </div>

          <div className="flex items-center gap-3">
            {/* Mobile filters button */}
            <MobileFilters className="md:hidden" />

            {/* Sort dropdown */}
            <ProductSort />
          </div>
        </div>

        {/* Products with sidebar */}
        <div className="flex gap-6">
          {/* Desktop sidebar */}
          <aside className="hidden md:block w-64 flex-shrink-0">
            <div className="sticky top-24">
              <ProductFilters />
            </div>
          </aside>

          {/* Product grid */}
          <div className="flex-1 min-w-0">
            <ProductGrid
              filters={{
                category: filters.category,
                search: filters.search,
                minPrice: filters.minPrice,
                maxPrice: filters.maxPrice,
                minRating: filters.minRating,
                freeShipping: filters.freeShipping,
                onSale: filters.onSale,
                inStock: filters.inStock,
                sort: filters.sort,
                limit: 20,
              }}
              onProductClick={handleProductClick}
            />
          </div>
        </div>
      </section>

      {/* Product Modal */}
      <ProductModal
        productId={selectedProductId}
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
      />
    </div>
  )
}
