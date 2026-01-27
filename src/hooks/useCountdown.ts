import { useEffect, useState } from 'react'

interface CountdownTime {
  hours: number
  minutes: number
  seconds: number
  isExpired: boolean
}

export function useCountdown(targetDate?: Date): CountdownTime {
  const getTargetDate = () => {
    if (targetDate) return targetDate

    // Default to midnight of the current day
    const now = new Date()
    const midnight = new Date(now)
    midnight.setDate(midnight.getDate() + 1)
    midnight.setHours(0, 0, 0, 0)
    return midnight
  }

  const calculateTimeLeft = (): CountdownTime => {
    const difference = getTargetDate().getTime() - new Date().getTime()

    if (difference <= 0) {
      return { hours: 0, minutes: 0, seconds: 0, isExpired: true }
    }

    return {
      hours: Math.floor(difference / (1000 * 60 * 60)),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
      isExpired: false,
    }
  }

  const [timeLeft, setTimeLeft] = useState<CountdownTime>(calculateTimeLeft)

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft())
    }, 1000)

    return () => clearInterval(timer)
  }, [targetDate])

  return timeLeft
}
