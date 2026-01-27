import * as React from 'react'
import {  cva } from 'class-variance-authority'
import { cn } from '../../lib/utils'
import type {VariantProps} from 'class-variance-authority';

const badgeVariants = cva(
  'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-primary text-primary-foreground',
        secondary: 'border-transparent bg-secondary text-secondary-foreground',
        destructive: 'border-transparent bg-destructive text-destructive-foreground',
        outline: 'text-foreground',
        success: 'border-transparent bg-success text-success-foreground',
        warning: 'border-transparent bg-warning text-warning-foreground',
        accent: 'border-transparent bg-accent text-accent-foreground',
        // Product-specific badges
        discount:
          'border-transparent bg-destructive text-destructive-foreground font-bold',
        choice: 'border-transparent bg-brand-orange text-white font-bold',
        'top-seller': 'border-transparent bg-brand-gold text-foreground font-bold',
        new: 'border-transparent bg-brand-green text-white font-bold',
        verified: 'border-transparent bg-primary text-primary-foreground',
        'free-shipping': 'border-transparent bg-success text-success-foreground',
        'low-stock': 'border-transparent bg-warning text-warning-foreground',
        'out-of-stock': 'border-transparent bg-muted text-muted-foreground',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />
}

export { Badge, badgeVariants }
