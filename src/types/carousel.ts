export interface CarouselSlide {
  id: string
  title: string
  subtitle: string
  imageUrl: string
  mobileImageUrl: string
  ctaText: string
  ctaLink: string
  backgroundColor: string
  startDate: string
  endDate: string
  priority: number
  targetAudience: Array<string>
}

export type CarouselContentType =
  | 'seasonal_sale'
  | 'category_promotion'
  | 'vendor_spotlight'
  | 'flash_deal'
