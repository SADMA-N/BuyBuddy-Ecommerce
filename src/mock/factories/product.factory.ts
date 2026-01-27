import { faker } from '@faker-js/faker'
import { CATEGORIES } from '../seeds/categories'
import { createVendor } from './vendor.factory'
import type {
  Product,
  ProductBadge,
  ProductImage,
  ProductPricing,
  ProductRating,
  ProductShipping,
  ProductVariant,
  ShippingOption,
  StockStatus,
} from '../../types/product'
import type { Vendor } from '../../types/vendor'

const PRODUCT_ADJECTIVES = [
  'Premium',
  'Ultra',
  'Pro',
  'Deluxe',
  'Essential',
  'Classic',
  'Modern',
  'Stylish',
  'Compact',
  'Portable',
  'Wireless',
  'Smart',
  'Advanced',
  'Professional',
  'Original',
]

const PRODUCT_NAMES_BY_CATEGORY: Record<string, Array<string>> = {
  electronics: [
    'Smartphone',
    'Laptop',
    'Tablet',
    'Wireless Earbuds',
    'Bluetooth Speaker',
    'Power Bank',
    'USB Cable',
    'Phone Case',
    'Screen Protector',
    'Charger',
    'Keyboard',
    'Mouse',
    'Webcam',
    'Monitor',
    'Hard Drive',
  ],
  fashion: [
    'T-Shirt',
    'Polo Shirt',
    'Jeans',
    'Dress',
    'Jacket',
    'Sweater',
    'Sneakers',
    'Sandals',
    'Belt',
    'Wallet',
    'Handbag',
    'Scarf',
    'Sunglasses',
    'Cap',
    'Watch',
  ],
  'home-living': [
    'Bed Sheet Set',
    'Pillow',
    'Blanket',
    'Curtain',
    'Rug',
    'Lamp',
    'Vase',
    'Clock',
    'Picture Frame',
    'Storage Box',
    'Shelf',
    'Chair',
    'Table',
    'Sofa Cover',
    'Doormat',
  ],
  beauty: [
    'Face Cream',
    'Sunscreen',
    'Shampoo',
    'Conditioner',
    'Body Lotion',
    'Lipstick',
    'Foundation',
    'Mascara',
    'Perfume',
    'Face Wash',
    'Serum',
    'Toner',
    'Face Mask',
    'Hair Oil',
    'Nail Polish',
  ],
  sports: [
    'Yoga Mat',
    'Dumbbell Set',
    'Resistance Band',
    'Jump Rope',
    'Water Bottle',
    'Gym Bag',
    'Running Shoes',
    'Sports Bra',
    'Shorts',
    'Tracksuit',
    'Tennis Racket',
    'Football',
    'Cricket Bat',
    'Badminton Set',
    'Fitness Tracker',
  ],
  toys: [
    'Building Blocks',
    'Puzzle',
    'Board Game',
    'Action Figure',
    'Doll',
    'Remote Control Car',
    'Stuffed Animal',
    'Card Game',
    'Art Set',
    'Science Kit',
    'Musical Toy',
    'Outdoor Play Set',
    'Train Set',
    'Toy Kitchen',
    'Learning Tablet',
  ],
  automotive: [
    'Car Phone Mount',
    'Seat Cover',
    'Floor Mat',
    'Air Freshener',
    'Car Charger',
    'Dash Cam',
    'Tire Inflator',
    'Jump Starter',
    'Tool Kit',
    'LED Lights',
    'Steering Wheel Cover',
    'Sunshade',
    'Trunk Organizer',
    'Helmet',
    'Bike Lock',
  ],
  groceries: [
    'Chips',
    'Cookies',
    'Chocolate',
    'Coffee',
    'Tea',
    'Juice',
    'Cereal',
    'Rice',
    'Pasta',
    'Cooking Oil',
    'Spices',
    'Honey',
    'Nuts',
    'Dried Fruits',
    'Energy Bar',
  ],
  books: [
    'Novel',
    'Notebook',
    'Pen Set',
    'Planner',
    'Dictionary',
    'Art Book',
    'Cookbook',
    'Self-Help Book',
    'Biography',
    'Comic Book',
    'Coloring Book',
    'Journal',
    'Pencil Set',
    'Highlighter Set',
    'Sticky Notes',
  ],
  jewelry: [
    'Necklace',
    'Earrings',
    'Bracelet',
    'Ring',
    'Watch',
    'Anklet',
    'Brooch',
    'Pendant',
    'Cufflinks',
    'Tie Pin',
    'Hair Clip',
    'Charm',
    'Chain',
    'Bangle',
    'Nose Pin',
  ],
}

const COLORS = [
  'Black',
  'White',
  'Red',
  'Blue',
  'Green',
  'Yellow',
  'Pink',
  'Purple',
  'Orange',
  'Gray',
  'Navy',
  'Brown',
  'Beige',
  'Gold',
  'Silver',
]

const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

function generateImages(productName: string, categoryId: string): Array<ProductImage> {
  const imageCount = faker.number.int({ min: 2, max: 5 })
  const seed = faker.number.int({ min: 1, max: 1000 })

  return Array.from({ length: imageCount }, (_, i) => ({
    url: `https://picsum.photos/seed/${seed + i}/600/600`,
    alt: `${productName} - Image ${i + 1}`,
    isPrimary: i === 0,
  }))
}

function generatePricing(): ProductPricing {
  const originalPrice = faker.number.int({ min: 200, max: 50000 })
  const hasDiscount = faker.datatype.boolean({ probability: 0.6 })
  const discountPercentage = hasDiscount
    ? faker.helpers.arrayElement([5, 10, 15, 20, 25, 30, 40, 50, 60, 70])
    : 0
  const currentPrice = Math.round(originalPrice * (1 - discountPercentage / 100))

  return {
    currentPrice,
    originalPrice,
    currency: 'BDT',
    currencySymbol: '৳',
    discountPercentage,
  }
}

function generateRating(): ProductRating {
  return {
    average: faker.number.float({ min: 2.5, max: 5, fractionDigits: 1 }),
    count: faker.number.int({ min: 5, max: 5000 }),
  }
}

function generateShipping(): ProductShipping {
  const freeShipping = faker.datatype.boolean({ probability: 0.4 })
  return {
    freeShipping,
    estimatedDays: faker.number.int({ min: 1, max: 7 }),
    cost: freeShipping ? 0 : faker.helpers.arrayElement([50, 60, 80, 100, 120, 150]),
  }
}

function generateStockStatus(): { status: StockStatus; stock: number } {
  const stock = faker.number.int({ min: 0, max: 500 })
  let status: StockStatus = 'in_stock'
  if (stock === 0) {
    status = 'out_of_stock'
  } else if (stock < 10) {
    status = 'low_stock'
  }
  return { status, stock }
}

function generateBadges(pricing: ProductPricing, rating: ProductRating): Array<ProductBadge> {
  const badges: Array<ProductBadge> = []

  if (pricing.discountPercentage >= 30) {
    badges.push('choice')
  }
  if (rating.count > 1000 && rating.average >= 4.5) {
    badges.push('top_seller')
  }
  if (faker.datatype.boolean({ probability: 0.15 })) {
    badges.push('new')
  }
  if (faker.datatype.boolean({ probability: 0.3 })) {
    badges.push('verified')
  }

  return badges.slice(0, 2)
}

function generateVariants(categoryId: string): Array<ProductVariant> {
  const variants: Array<ProductVariant> = []
  const hasColorVariant = faker.datatype.boolean({ probability: 0.6 })
  const hasSizeVariant = ['fashion', 'sports'].includes(categoryId)

  if (hasColorVariant) {
    const colorCount = faker.number.int({ min: 2, max: 5 })
    const selectedColors = faker.helpers.arrayElements(COLORS, colorCount)
    selectedColors.forEach((color) => {
      variants.push({
        id: faker.string.uuid(),
        type: 'color',
        value: color,
        priceModifier: 0,
        stock: faker.number.int({ min: 0, max: 100 }),
      })
    })
  }

  if (hasSizeVariant) {
    const sizeCount = faker.number.int({ min: 3, max: 6 })
    const selectedSizes = SIZES.slice(0, sizeCount)
    selectedSizes.forEach((size) => {
      variants.push({
        id: faker.string.uuid(),
        type: 'size',
        value: size,
        priceModifier: size === 'XXL' ? 100 : 0,
        stock: faker.number.int({ min: 0, max: 50 }),
      })
    })
  }

  return variants
}

function generateShippingOptions(): Array<ShippingOption> {
  return [
    { method: 'Standard Delivery', cost: 60, estimatedDays: 5 },
    { method: 'Express Delivery', cost: 120, estimatedDays: 2 },
    { method: 'Same Day Delivery', cost: 200, estimatedDays: 0 },
  ]
}

function generateKeyFeatures(productName: string, categoryId: string): Array<string> {
  const featureCount = faker.number.int({ min: 3, max: 6 })
  const features: Array<string> = []

  for (let i = 0; i < featureCount; i++) {
    features.push(faker.commerce.productDescription().split('.')[0])
  }

  return features
}

export function createProduct(
  vendorPool?: Array<Vendor>,
  categoryId?: string
): Product {
  const category = categoryId
    ? CATEGORIES.find((c) => c.id === categoryId) || faker.helpers.arrayElement(CATEGORIES)
    : faker.helpers.arrayElement(CATEGORIES)

  const productNames = PRODUCT_NAMES_BY_CATEGORY[category.id] ?? ['Product']
  const baseName = faker.helpers.arrayElement(productNames)
  const adjective = faker.helpers.arrayElement(PRODUCT_ADJECTIVES)
  const title = `${adjective} ${baseName}`
  const slug = title.toLowerCase().replace(/\s+/g, '-') + '-' + faker.string.alphanumeric(6)

  const pricing = generatePricing()
  const rating = generateRating()
  const { status: stockStatus, stock } = generateStockStatus()

  const vendor = vendorPool
    ? faker.helpers.arrayElement(vendorPool)
    : createVendor()

  return {
    id: faker.string.uuid(),
    title,
    slug,
    description: faker.commerce.productDescription(),
    descriptionShort: faker.commerce.productDescription().slice(0, 100) + '...',
    images: generateImages(title, category.id),
    vendor: {
      id: vendor.id,
      name: vendor.name,
      isVerified: vendor.isVerified,
    },
    pricing,
    rating,
    shipping: generateShipping(),
    stockStatus,
    stock,
    badges: generateBadges(pricing, rating),
    categoryId: category.id,
    keyFeatures: generateKeyFeatures(title, category.id),
    variants: generateVariants(category.id),
    shippingOptions: generateShippingOptions(),
    returnPolicy: '7 days return policy',
    warranty: faker.helpers.arrayElement(['6 months', '1 year', '2 years', 'No warranty']),
    createdAt: faker.date.past({ years: 1 }).toISOString(),
  }
}

export function createProducts(
  count: number,
  vendorPool?: Array<Vendor>,
  categoryId?: string
): Array<Product> {
  return Array.from({ length: count }, () =>
    createProduct(vendorPool, categoryId)
  )
}

export function createTodaysDeal(vendorPool?: Array<Vendor>): Product {
  const product = createProduct(vendorPool)

  // Ensure deals have higher discounts
  product.pricing.discountPercentage = faker.helpers.arrayElement([30, 40, 50, 60, 70])
  product.pricing.currentPrice = Math.round(
    product.pricing.originalPrice * (1 - product.pricing.discountPercentage / 100)
  )
  product.badges = ['choice', ...product.badges.filter((b) => b !== 'choice')].slice(0, 2)

  return product
}

export function createTodaysDeals(count: number, vendorPool?: Array<Vendor>): Array<Product> {
  return Array.from({ length: count }, () => createTodaysDeal(vendorPool))
}
