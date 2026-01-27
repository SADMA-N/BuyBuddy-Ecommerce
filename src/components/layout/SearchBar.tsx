import * as React from 'react'
import { useEffect, useRef, useState } from 'react'
import { Loader2, Search, X } from 'lucide-react'
import { useProductSearch } from '../../hooks/useProducts'
import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { formatBDT } from '../../lib/currency'
import { cn } from '../../lib/utils'

interface SearchBarProps {
  className?: string
  onProductSelect?: (productId: string) => void
}

export function SearchBar({ className, onProductSelect }: SearchBarProps) {
  const [query, setQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const { data: results, isLoading } = useProductSearch(query, query.length >= 2)

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Open dropdown when there are results
  useEffect(() => {
    if (results && results.length > 0 && query.length >= 2) {
      setIsOpen(true)
    }
  }, [results, query])

  const handleClear = () => {
    setQuery('')
    setIsOpen(false)
    inputRef.current?.focus()
  }

  const handleSelect = (productId: string) => {
    setIsOpen(false)
    setQuery('')
    onProductSelect?.(productId)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      // Navigate to search results page
      window.location.href = `/?search=${encodeURIComponent(query)}`
    }
  }

  return (
    <div ref={containerRef} className={cn('relative w-full max-w-2xl', className)}>
      <form onSubmit={handleSubmit} className="relative">
        <Input
          ref={inputRef}
          type="search"
          placeholder="Search for products..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => query.length >= 2 && results?.length && setIsOpen(true)}
          leftIcon={<Search className="h-4 w-4" />}
          rightIcon={
            query ? (
              <button type="button" onClick={handleClear} className="hover:text-foreground">
                <X className="h-4 w-4" />
              </button>
            ) : null
          }
          className="pr-20"
        />
        <Button
          type="submit"
          size="sm"
          className="absolute right-1 top-1/2 -translate-y-1/2"
        >
          Search
        </Button>
      </form>

      {/* Autocomplete dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-popover border border-border rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto">
          {isLoading ? (
            <div className="flex items-center justify-center p-4">
              <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
            </div>
          ) : results && results.length > 0 ? (
            <ul className="py-2">
              {results.map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(product.id)}
                    className="w-full flex items-center gap-3 px-4 py-2 hover:bg-muted transition-colors text-left"
                  >
                    <img
                      src={product.images[0]?.url}
                      alt={product.title}
                      className="w-12 h-12 object-cover rounded"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{product.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {product.vendor.name}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold text-primary">
                        {formatBDT(product.pricing.currentPrice)}
                      </p>
                      {product.pricing.discountPercentage > 0 && (
                        <p className="text-xs text-muted-foreground line-through">
                          {formatBDT(product.pricing.originalPrice)}
                        </p>
                      )}
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          ) : query.length >= 2 ? (
            <div className="p-4 text-center text-muted-foreground">
              No products found
            </div>
          ) : null}
        </div>
      )}
    </div>
  )
}
