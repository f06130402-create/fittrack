/** Format a number with commas e.g. 1234 → "1,234" */
export function formatNumber(n: number, decimals = 0): string {
  return n.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}

/** Format calories */
export function formatCals(n: number): string {
  return `${formatNumber(Math.round(n))} kcal`
}

/** Format grams */
export function formatGrams(n: number): string {
  return `${Math.round(n)}g`
}

/** Format water in ml or L */
export function formatWater(ml: number): string {
  if (ml >= 1000) return `${(ml / 1000).toFixed(1)}L`
  return `${ml}ml`
}

/** Format weight */
export function formatWeight(w: number, unit: 'kg' | 'lbs' = 'kg'): string {
  return `${w.toFixed(1)} ${unit}`
}

/** Format a percentage 0–100 */
export function formatPercent(value: number, total: number): string {
  if (total === 0) return '0%'
  return `${Math.round((value / total) * 100)}%`
}

/** Clamp a number between min and max */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

/** Progress ratio 0–1 (clamped) */
export function progressRatio(value: number, goal: number): number {
  if (goal === 0) return 0
  return clamp(value / goal, 0, 1)
}

/** Convert kg to lbs */
export function kgToLbs(kg: number): number {
  return kg * 2.20462
}

/** Convert lbs to kg */
export function lbsToKg(lbs: number): number {
  return lbs / 2.20462
}

/** Capitalize first letter */
export function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1)
}
