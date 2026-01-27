import type { LucideIcon } from 'lucide-react'

export interface Category {
  id: string
  name: string
  slug: string
  icon: string // Lucide icon name
  subcategories: Array<Subcategory>
  productCount: number
}

export interface Subcategory {
  id: string
  name: string
  slug: string
  parentId: string
}

// Map of category IDs to their Lucide icon components
export type CategoryIconMap = Record<string, LucideIcon>
