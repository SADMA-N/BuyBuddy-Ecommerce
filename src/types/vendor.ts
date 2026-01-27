export interface Vendor {
  id: string
  name: string
  slug: string
  isVerified: boolean
  rating: number
  productCount: number
  location: string
}

export type VendorLocation =
  | 'Dhaka'
  | 'Chittagong'
  | 'Sylhet'
  | 'Rajshahi'
  | 'Khulna'
