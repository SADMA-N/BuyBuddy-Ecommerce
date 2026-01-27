import * as React from 'react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion'
import { cn } from '../../lib/utils'

interface FooterLinksProps {
  className?: string
}

const linkGroups = [
  {
    title: 'Customer Service',
    links: [
      { label: 'Help Center', href: '#' },
      { label: 'Track Order', href: '#' },
      { label: 'Returns & Refunds', href: '#' },
      { label: 'Shipping Info', href: '#' },
      { label: 'Contact Us', href: '#' },
    ],
  },
  {
    title: 'About BuyBuddy',
    links: [
      { label: 'About Us', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Press', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Affiliate Program', href: '#' },
    ],
  },
  {
    title: 'Sell on BuyBuddy',
    links: [
      { label: 'Start Selling', href: '#' },
      { label: 'Seller Center', href: '#' },
      { label: 'Seller Policies', href: '#' },
      { label: 'Seller Academy', href: '#' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Terms of Service', href: '#' },
      { label: 'Privacy Policy', href: '#' },
      { label: 'Cookie Policy', href: '#' },
      { label: 'Intellectual Property', href: '#' },
    ],
  },
]

export function FooterLinks({ className }: FooterLinksProps) {
  return (
    <>
      {/* Desktop layout */}
      <div className={cn('hidden md:grid md:grid-cols-4 gap-8', className)}>
        {linkGroups.map((group) => (
          <div key={group.title}>
            <h4 className="font-semibold mb-4">{group.title}</h4>
            <ul className="space-y-2">
              {group.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Mobile accordion layout */}
      <Accordion type="multiple" className={cn('md:hidden', className)}>
        {linkGroups.map((group) => (
          <AccordionItem key={group.title} value={group.title}>
            <AccordionTrigger className="text-sm font-semibold">
              {group.title}
            </AccordionTrigger>
            <AccordionContent>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </>
  )
}
