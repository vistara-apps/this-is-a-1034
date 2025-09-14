export function formatCurrency(value: number, decimals: number = 4): string {
  if (value === 0) return '$0.00'
  
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(1)}M`
  }
  
  if (value >= 1000) {
    return `$${(value / 1000).toFixed(1)}K`
  }
  
  return `$${value.toFixed(decimals)}`
}

export function formatPercent(value: number): string {
  return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`
}

export function formatNumber(value: number, decimals: number = 0): string {
  return value.toLocaleString('en-US', { 
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals 
  })
}