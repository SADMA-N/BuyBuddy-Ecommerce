import * as React from 'react'
import { useState } from 'react'
import { SlidersHorizontal, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useFilters } from '../../contexts/FilterContext'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { ProductFilters } from './ProductFilters'

interface MobileFiltersProps {
  className?: string
}

export function MobileFilters({ className }: MobileFiltersProps) {
  const [isOpen, setIsOpen] = useState(false)
  const { getActiveFilterCount } = useFilters()
  const activeCount = getActiveFilterCount()

  return (
    <>
      <Button
        variant="outline"
        className={className}
        onClick={() => setIsOpen(true)}
      >
        <SlidersHorizontal className="h-4 w-4 mr-2" />
        Filters
        {activeCount > 0 && (
          <Badge variant="secondary" className="ml-2">
            {activeCount}
          </Badge>
        )}
      </Button>

      {/* Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Bottom sheet */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 bg-background z-50 rounded-t-2xl max-h-[80vh] overflow-hidden"
          >
            {/* Handle */}
            <div className="flex justify-center pt-2 pb-1">
              <div className="w-10 h-1 bg-muted rounded-full" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between px-4 py-2 border-b border-border">
              <h3 className="text-lg font-semibold">Filters</h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            {/* Filters */}
            <div className="overflow-y-auto p-4 max-h-[calc(80vh-100px)]">
              <ProductFilters />
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-border">
              <Button className="w-full" onClick={() => setIsOpen(false)}>
                Show Results
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
