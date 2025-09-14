export interface YTAsset {
  id: string
  symbol: string
  name: string
  price: number
  change24h: number
  volume24h: number
  marketCap: number
  apy: number
  maturity: string
  lastUpdated: Date
}

export interface Watchlist {
  watchlistId: string
  userId: string
  name: string
  assetSymbols: string[]
  createdAt: Date
}

export interface Alert {
  alertId: string
  userId: string
  symbol: string
  type: 'above' | 'below' | 'change'
  threshold?: number
  percentageChange?: number
  notificationChannel: 'telegram' | 'slack' | 'email'
  isActive: boolean
  createdAt: Date
}

export interface User {
  userId: string
  email: string
  subscriptionTier: 'free' | 'premium' | 'pro'
  createdAt: Date
}

export interface HistoricalData {
  timestamp: Date
  price: number
  volume: number
  high: number
  low: number
  open: number
  close: number
}