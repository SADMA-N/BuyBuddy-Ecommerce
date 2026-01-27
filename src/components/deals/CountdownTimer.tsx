import * as React from 'react'
import { useCountdown } from '../../hooks/useCountdown'
import { cn } from '../../lib/utils'

interface CountdownTimerProps {
  targetDate?: Date
  className?: string
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="bg-foreground text-background px-2 py-1 rounded font-mono font-bold text-lg md:text-xl min-w-[2.5rem] text-center">
        {value.toString().padStart(2, '0')}
      </span>
      <span className="text-xs text-muted-foreground mt-1">{label}</span>
    </div>
  )
}

export function CountdownTimer({ targetDate, className }: CountdownTimerProps) {
  const { hours, minutes, seconds, isExpired } = useCountdown(targetDate)

  if (isExpired) {
    return (
      <div className={cn('text-muted-foreground', className)}>
        Deal ended
      </div>
    )
  }

  return (
    <div className={cn('flex items-center gap-1', className)}>
      <TimeUnit value={hours} label="hrs" />
      <span className="text-lg font-bold text-foreground self-start mt-1">:</span>
      <TimeUnit value={minutes} label="min" />
      <span className="text-lg font-bold text-foreground self-start mt-1">:</span>
      <TimeUnit value={seconds} label="sec" />
    </div>
  )
}
