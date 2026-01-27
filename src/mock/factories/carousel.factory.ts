import type { CarouselSlide } from '../../types/carousel'

const PROMO_SLIDES: Array<Omit<CarouselSlide, 'id' | 'startDate' | 'endDate'>> = [
  {
    title: 'Mega Sale Eid Collection',
    subtitle: 'Up to 70% off on Fashion & Electronics',
    imageUrl: 'https://picsum.photos/seed/eid-sale/1920/600',
    mobileImageUrl: 'https://picsum.photos/seed/eid-sale-m/800/400',
    ctaText: 'Shop Now',
    ctaLink: '/?category=fashion',
    backgroundColor: '#1a365d',
    priority: 1,
    targetAudience: ['all'],
  },
  {
    title: 'Electronics Flash Deal',
    subtitle: 'Premium Gadgets at Unbeatable Prices',
    imageUrl: 'https://picsum.photos/seed/electronics/1920/600',
    mobileImageUrl: 'https://picsum.photos/seed/electronics-m/800/400',
    ctaText: 'Explore Deals',
    ctaLink: '/?category=electronics',
    backgroundColor: '#2d3748',
    priority: 2,
    targetAudience: ['tech-enthusiasts'],
  },
  {
    title: 'Fashion Week Special',
    subtitle: 'Trendy Styles for Every Occasion',
    imageUrl: 'https://picsum.photos/seed/fashion/1920/600',
    mobileImageUrl: 'https://picsum.photos/seed/fashion-m/800/400',
    ctaText: 'View Collection',
    ctaLink: '/?category=fashion',
    backgroundColor: '#553c9a',
    priority: 3,
    targetAudience: ['fashion-lovers'],
  },
  {
    title: 'Home Essentials Sale',
    subtitle: 'Transform Your Living Space',
    imageUrl: 'https://picsum.photos/seed/home/1920/600',
    mobileImageUrl: 'https://picsum.photos/seed/home-m/800/400',
    ctaText: 'Shop Home',
    ctaLink: '/?category=home-living',
    backgroundColor: '#285e61',
    priority: 4,
    targetAudience: ['homeowners'],
  },
  {
    title: 'Beauty Bonanza',
    subtitle: 'Skincare & Makeup at Best Prices',
    imageUrl: 'https://picsum.photos/seed/beauty/1920/600',
    mobileImageUrl: 'https://picsum.photos/seed/beauty-m/800/400',
    ctaText: 'Shop Beauty',
    ctaLink: '/?category=beauty',
    backgroundColor: '#97266d',
    priority: 5,
    targetAudience: ['beauty-enthusiasts'],
  },
  {
    title: 'Free Shipping Weekend',
    subtitle: 'No delivery charges on orders above ৳999',
    imageUrl: 'https://picsum.photos/seed/shipping/1920/600',
    mobileImageUrl: 'https://picsum.photos/seed/shipping-m/800/400',
    ctaText: 'Start Shopping',
    ctaLink: '/',
    backgroundColor: '#2f855a',
    priority: 6,
    targetAudience: ['all'],
  },
]

export function createCarouselSlides(): Array<CarouselSlide> {
  const now = new Date()
  const endDate = new Date(now)
  endDate.setDate(endDate.getDate() + 7)

  return PROMO_SLIDES.map((slide, index) => ({
    ...slide,
    id: `slide-${index + 1}`,
    startDate: now.toISOString(),
    endDate: endDate.toISOString(),
  }))
}

export function getActiveSlides(slides: Array<CarouselSlide>): Array<CarouselSlide> {
  const now = new Date()
  return slides
    .filter((slide) => {
      const start = new Date(slide.startDate)
      const end = new Date(slide.endDate)
      return now >= start && now <= end
    })
    .sort((a, b) => a.priority - b.priority)
}
