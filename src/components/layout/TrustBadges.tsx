import * as React from 'react'
import { CreditCard, RotateCcw, Shield, Truck } from 'lucide-react'
import { cn } from '../../lib/utils'

interface TrustBadgesProps {
  className?: string
}

const badges = [
  {
    icon: Truck,
    title: 'Free Shipping',
    description: 'On orders over ৳999',
  },
  {
    icon: CreditCard,
    title: 'Cash on Delivery',
    description: 'Pay when you receive',
  },
  {
    icon: RotateCcw,
    title: 'Easy Returns',
    description: '7-day return policy',
  },
  {
    icon: Shield,
    title: 'Secure Checkout',
    description: '100% protected payments',
  },
]

export function TrustBadges({ className }: TrustBadgesProps) {
  return (
    <div className={cn('grid grid-cols-2 md:grid-cols-4 gap-4', className)}>
      {badges.map((badge) => (
        <div
          key={badge.title}
          className="flex items-center gap-3 p-4 rounded-xl bg-muted/50"
        >
          <div className="p-2 rounded-lg bg-primary/10">
            <badge.icon className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="font-medium text-sm">{badge.title}</p>
            <p className="text-xs text-muted-foreground">{badge.description}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
