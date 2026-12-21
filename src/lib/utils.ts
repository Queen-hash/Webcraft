import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

function groupDigits(value: number): string {
  return String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, ".")
}

export function formatRupiah(amount: number): string {
  // Currency spacing from Intl differs between Node and phone browsers,
  // which causes hydration mismatches. Format it deterministically instead.
  return `Rp\u00A0${groupDigits(amount)}`
}

export function discountPercent(originalPrice: number, price: number): number {
  if (originalPrice <= price) return 0
  return Math.round(((originalPrice - price) / originalPrice) * 100)
}