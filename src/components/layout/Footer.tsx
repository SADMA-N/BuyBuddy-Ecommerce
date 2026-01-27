import * as React from 'react'
import { Link } from '@tanstack/react-router'
import { cn } from '../../lib/utils'
import { NewsletterSignup } from './NewsletterSignup'
import { TrustBadges } from './TrustBadges'
import { FooterLinks } from './FooterLinks'
import { SocialLinks } from './SocialLinks'
import { PaymentMethods } from './PaymentMethods'

interface FooterProps {
  className?: string
}

export function Footer({ className }: FooterProps) {
  const currentYear = new Date().getFullYear()

  return (
    <footer className={cn('bg-muted/30 border-t border-border', className)}>
      {/* Trust badges */}
      <div className="container mx-auto px-4 py-8">
        <TrustBadges />
      </div>

      {/* Main footer content */}
      <div className="container mx-auto px-4 py-8 border-t border-border">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Newsletter */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">B</span>
              </div>
              <span className="text-xl font-bold">
                <span className="text-primary">Buy</span>
                <span className="text-foreground">Buddy</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground mb-4">
              Your trusted e-commerce destination in Bangladesh. Shop smart, live better with BuyBuddy.
            </p>
            <NewsletterSignup />
          </div>

          {/* Footer links */}
          <div className="lg:col-span-2">
            <FooterLinks />
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-col md:flex-row items-center gap-4">
              <p className="text-sm text-muted-foreground">
                &copy; {currentYear} BuyBuddy. All rights reserved.
              </p>
              <SocialLinks />
            </div>
            <PaymentMethods />
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
