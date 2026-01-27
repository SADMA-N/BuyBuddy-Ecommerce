import type { Category } from '../../types/category'

export const CATEGORIES: Array<Category> = [
  {
    id: 'electronics',
    name: 'Electronics',
    slug: 'electronics',
    icon: 'Smartphone',
    productCount: 0,
    subcategories: [
      { id: 'phones', name: 'Mobile Phones', slug: 'phones', parentId: 'electronics' },
      { id: 'laptops', name: 'Laptops', slug: 'laptops', parentId: 'electronics' },
      { id: 'tablets', name: 'Tablets', slug: 'tablets', parentId: 'electronics' },
      { id: 'accessories', name: 'Accessories', slug: 'accessories', parentId: 'electronics' },
    ],
  },
  {
    id: 'fashion',
    name: 'Fashion',
    slug: 'fashion',
    icon: 'Shirt',
    productCount: 0,
    subcategories: [
      { id: 'mens-clothing', name: "Men's Clothing", slug: 'mens-clothing', parentId: 'fashion' },
      { id: 'womens-clothing', name: "Women's Clothing", slug: 'womens-clothing', parentId: 'fashion' },
      { id: 'kids-clothing', name: "Kids' Clothing", slug: 'kids-clothing', parentId: 'fashion' },
      { id: 'shoes', name: 'Shoes', slug: 'shoes', parentId: 'fashion' },
    ],
  },
  {
    id: 'home-living',
    name: 'Home & Living',
    slug: 'home-living',
    icon: 'Home',
    productCount: 0,
    subcategories: [
      { id: 'furniture', name: 'Furniture', slug: 'furniture', parentId: 'home-living' },
      { id: 'kitchen', name: 'Kitchen', slug: 'kitchen', parentId: 'home-living' },
      { id: 'bedding', name: 'Bedding', slug: 'bedding', parentId: 'home-living' },
      { id: 'decor', name: 'Decor', slug: 'decor', parentId: 'home-living' },
    ],
  },
  {
    id: 'beauty',
    name: 'Beauty & Health',
    slug: 'beauty',
    icon: 'Sparkles',
    productCount: 0,
    subcategories: [
      { id: 'skincare', name: 'Skincare', slug: 'skincare', parentId: 'beauty' },
      { id: 'makeup', name: 'Makeup', slug: 'makeup', parentId: 'beauty' },
      { id: 'haircare', name: 'Hair Care', slug: 'haircare', parentId: 'beauty' },
      { id: 'health', name: 'Health', slug: 'health', parentId: 'beauty' },
    ],
  },
  {
    id: 'sports',
    name: 'Sports & Outdoors',
    slug: 'sports',
    icon: 'Dumbbell',
    productCount: 0,
    subcategories: [
      { id: 'fitness', name: 'Fitness', slug: 'fitness', parentId: 'sports' },
      { id: 'outdoor', name: 'Outdoor', slug: 'outdoor', parentId: 'sports' },
      { id: 'sportswear', name: 'Sportswear', slug: 'sportswear', parentId: 'sports' },
      { id: 'equipment', name: 'Equipment', slug: 'equipment', parentId: 'sports' },
    ],
  },
  {
    id: 'toys',
    name: 'Toys & Games',
    slug: 'toys',
    icon: 'Gamepad2',
    productCount: 0,
    subcategories: [
      { id: 'action-figures', name: 'Action Figures', slug: 'action-figures', parentId: 'toys' },
      { id: 'board-games', name: 'Board Games', slug: 'board-games', parentId: 'toys' },
      { id: 'educational', name: 'Educational', slug: 'educational', parentId: 'toys' },
      { id: 'dolls', name: 'Dolls', slug: 'dolls', parentId: 'toys' },
    ],
  },
  {
    id: 'automotive',
    name: 'Automotive',
    slug: 'automotive',
    icon: 'Car',
    productCount: 0,
    subcategories: [
      { id: 'car-accessories', name: 'Car Accessories', slug: 'car-accessories', parentId: 'automotive' },
      { id: 'bike-accessories', name: 'Bike Accessories', slug: 'bike-accessories', parentId: 'automotive' },
      { id: 'tools', name: 'Tools', slug: 'tools', parentId: 'automotive' },
      { id: 'parts', name: 'Parts', slug: 'parts', parentId: 'automotive' },
    ],
  },
  {
    id: 'groceries',
    name: 'Groceries',
    slug: 'groceries',
    icon: 'ShoppingBasket',
    productCount: 0,
    subcategories: [
      { id: 'snacks', name: 'Snacks', slug: 'snacks', parentId: 'groceries' },
      { id: 'beverages', name: 'Beverages', slug: 'beverages', parentId: 'groceries' },
      { id: 'pantry', name: 'Pantry', slug: 'pantry', parentId: 'groceries' },
      { id: 'frozen', name: 'Frozen', slug: 'frozen', parentId: 'groceries' },
    ],
  },
  {
    id: 'books',
    name: 'Books & Stationery',
    slug: 'books',
    icon: 'BookOpen',
    productCount: 0,
    subcategories: [
      { id: 'fiction', name: 'Fiction', slug: 'fiction', parentId: 'books' },
      { id: 'non-fiction', name: 'Non-Fiction', slug: 'non-fiction', parentId: 'books' },
      { id: 'stationery', name: 'Stationery', slug: 'stationery', parentId: 'books' },
      { id: 'textbooks', name: 'Textbooks', slug: 'textbooks', parentId: 'books' },
    ],
  },
  {
    id: 'jewelry',
    name: 'Jewelry & Watches',
    slug: 'jewelry',
    icon: 'Watch',
    productCount: 0,
    subcategories: [
      { id: 'necklaces', name: 'Necklaces', slug: 'necklaces', parentId: 'jewelry' },
      { id: 'rings', name: 'Rings', slug: 'rings', parentId: 'jewelry' },
      { id: 'watches', name: 'Watches', slug: 'watches', parentId: 'jewelry' },
      { id: 'bracelets', name: 'Bracelets', slug: 'bracelets', parentId: 'jewelry' },
    ],
  },
]

export const CATEGORY_ICON_MAP: Record<string, string> = {
  electronics: 'Smartphone',
  fashion: 'Shirt',
  'home-living': 'Home',
  beauty: 'Sparkles',
  sports: 'Dumbbell',
  toys: 'Gamepad2',
  automotive: 'Car',
  groceries: 'ShoppingBasket',
  books: 'BookOpen',
  jewelry: 'Watch',
}

export function getCategoryById(id: string): Category | undefined {
  return CATEGORIES.find((cat) => cat.id === id)
}

export function getAllSubcategories() {
  return CATEGORIES.flatMap((cat) => cat.subcategories)
}
