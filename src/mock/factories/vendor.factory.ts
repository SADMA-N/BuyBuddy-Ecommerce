import { faker } from '@faker-js/faker'
import type { Vendor, VendorLocation } from '../../types/vendor'

const VENDOR_LOCATIONS: Array<VendorLocation> = [
  'Dhaka',
  'Chittagong',
  'Sylhet',
  'Rajshahi',
  'Khulna',
]

const VENDOR_NAME_PREFIXES = [
  'BD',
  'Bangla',
  'Dhaka',
  'Bengal',
  'Golden',
  'Star',
  'Prime',
  'Royal',
  'Elite',
  'Super',
  'Mega',
  'Best',
  'Top',
  'Quick',
  'Fast',
]

const VENDOR_NAME_SUFFIXES = [
  'Store',
  'Shop',
  'Mart',
  'Hub',
  'Zone',
  'World',
  'Express',
  'Direct',
  'Plus',
  'Gallery',
  'Bazaar',
  'Point',
  'Center',
  'Outlet',
  'Emporium',
]

export function createVendor(): Vendor {
  const prefix = faker.helpers.arrayElement(VENDOR_NAME_PREFIXES)
  const suffix = faker.helpers.arrayElement(VENDOR_NAME_SUFFIXES)
  const name = `${prefix} ${suffix}`
  const slug = name.toLowerCase().replace(/\s+/g, '-')

  return {
    id: faker.string.uuid(),
    name,
    slug,
    isVerified: faker.datatype.boolean({ probability: 0.7 }),
    rating: faker.number.float({ min: 3.5, max: 5, fractionDigits: 1 }),
    productCount: faker.number.int({ min: 10, max: 500 }),
    location: faker.helpers.arrayElement(VENDOR_LOCATIONS),
  }
}

export function createVendors(count: number): Array<Vendor> {
  return Array.from({ length: count }, () => createVendor())
}
