import * as React from 'react'
import { Banknote, Building2, CreditCard, Smartphone } from 'lucide-react'
import { cn } from '../../lib/utils'

interface PaymentMethodsProps {
  className?: string
}

const paymentMethods = [
  { icon: CreditCard, label: 'Visa/Mastercard' },
  { icon: Banknote, label: 'Cash on Delivery' },
  { icon: Smartphone, label: 'bKash' },
  { icon: Smartphone, label: 'Nagad' },
  { icon: Building2, label: 'Bank Transfer' },
]

export function PaymentMethods({ className }: PaymentMethodsProps) {
  return (
    <div className={className}>
      <p className="text-sm text-muted-foreground mb-2">We accept:</p>
      <div className="flex flex-wrap items-center gap-3">
        {paymentMethods.map((method) => (
          <div
            key={method.label}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-muted rounded-md"
            title={method.label}
          >
            <method.icon className="h-4 w-4 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">{method.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
