import * as React from 'react'
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react'
import { Button } from '../ui/button'
import { cn } from '../../lib/utils'

interface SocialLinksProps {
  className?: string
}

const socials = [
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Twitter, label: 'Twitter', href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Youtube, label: 'YouTube', href: '#' },
]

export function SocialLinks({ className }: SocialLinksProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      {socials.map((social) => (
        <Button
          key={social.label}
          variant="ghost"
          size="icon"
          asChild
          className="hover:text-primary"
        >
          <a href={social.href} aria-label={social.label}>
            <social.icon className="h-5 w-5" />
          </a>
        </Button>
      ))}
    </div>
  )
}
