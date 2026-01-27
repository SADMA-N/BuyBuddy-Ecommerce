/**
 * Currency formatting utilities for BDT (Bangladeshi Taka)
 */

const CURRENCY_SYMBOL = '৳'
const CURRENCY_CODE = 'BDT'

/**
 * Formats a number as BDT currency
 * @param amount - The amount to format
 * @param options - Formatting options
 * @returns Formatted currency string (e.g., "৳1,299")
 */
export function formatBDT(
  amount: number,
  options: {
    showSymbol?: boolean
    showDecimals?: boolean
  } = {}
): string {
  const { showSymbol = true, showDecimals = false } = options

  const formatted = new Intl.NumberFormat('en-BD', {
    minimumFractionDigits: showDecimals ? 2 : 0,
    maximumFractionDigits: showDecimals ? 2 : 0,
  }).format(amount)

  return showSymbol ? `${CURRENCY_SYMBOL}${formatted}` : formatted
}

/**
 * Calculates the discounted price
 * @param originalPrice - Original price
 * @param discountPercent - Discount percentage (0-100)
 * @returns Discounted price
 */
export function calculateDiscountedPrice(
  originalPrice: number,
  discountPercent: number
): number {
  return Math.round(originalPrice * (1 - discountPercent / 100))
}

/**
 * Formats a price range for display
 * @param min - Minimum price
 * @param max - Maximum price
 * @returns Formatted range (e.g., "৳500 - ৳2,000")
 */
export function formatPriceRange(min: number, max: number): string {
  return `${formatBDT(min)} - ${formatBDT(max)}`
}

export { CURRENCY_SYMBOL, CURRENCY_CODE }
