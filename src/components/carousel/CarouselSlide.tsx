import * as React from 'react'
import { Button } from '../ui/button'
import { cn } from '../../lib/utils'
import type { CarouselSlide as CarouselSlideType } from '../../types/carousel'

interface CarouselSlideProps {
  slide: CarouselSlideType
  className?: string
}

export function CarouselSlide({ slide, className }: CarouselSlideProps) {
  return (
    <div
      className={cn(
        'relative flex-[0_0_100%] min-w-0 overflow-hidden rounded-xl',
        className
      )}
      style={{ backgroundColor: slide.backgroundColor }}
    >
      {/* Background image */}
      <picture>
        <source
          media="(max-width: 768px)"
          srcSet={slide.mobileImageUrl}
        />
        <img
          src={slide.imageUrl}
          alt={slide.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </picture>

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />

      {/* Content */}
      <div className="relative h-full flex items-center">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-lg">
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white mb-3 md:mb-4 leading-tight">
              {slide.title}
            </h2>
            <p className="text-sm md:text-lg text-white/90 mb-4 md:mb-6">
              {slide.subtitle}
            </p>
            <Button
              size="lg"
              className="bg-white text-foreground hover:bg-white/90"
              asChild
            >
              <a href={slide.ctaLink}>{slide.ctaText}</a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
