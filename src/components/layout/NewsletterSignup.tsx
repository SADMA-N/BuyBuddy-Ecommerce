import * as React from 'react'
import { useState } from 'react'
import { CheckCircle, Mail } from 'lucide-react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { cn } from '../../lib/utils'

interface NewsletterSignupProps {
  className?: string
}

export function NewsletterSignup({ className }: NewsletterSignupProps) {
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState('')

  const validateEmail = (emailToValidate: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailToValidate)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!email) {
      setError('Please enter your email address')
      return
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email address')
      return
    }

    // Simulate API call
    setIsSubmitted(true)
    setEmail('')
  }

  if (isSubmitted) {
    return (
      <div className={cn('text-center', className)}>
        <div className="flex items-center justify-center gap-2 text-success mb-2">
          <CheckCircle className="h-5 w-5" />
          <span className="font-medium">Thank you for subscribing!</span>
        </div>
        <p className="text-sm text-muted-foreground">
          You'll receive our latest deals and updates in your inbox.
        </p>
      </div>
    )
  }

  return (
    <div className={className}>
      <h3 className="text-lg font-semibold mb-2">Subscribe to our Newsletter</h3>
      <p className="text-sm text-muted-foreground mb-4">
        Get exclusive deals, new arrivals, and special offers delivered to your inbox.
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
        <Input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          leftIcon={<Mail className="h-4 w-4" />}
          error={error}
          className="flex-1"
        />
        <Button type="submit" className="shrink-0">
          Subscribe
        </Button>
      </form>
    </div>
  )
}
