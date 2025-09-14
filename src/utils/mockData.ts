import { YTAsset, HistoricalData } from '../types'
import { subDays } from 'date-fns'

export const mockAssets: YTAsset[] = [
  {
    id: '1',
    symbol: 'YT-stETH-26DEC2024',
    name: 'Yield Token stETH Dec 2024',
    price: 0.0234,
    change24h: 2.45,
    volume24h: 125000,
    marketCap: 2500000,
    apy: 8.45,
    maturity: '2024-12-26',
    lastUpdated: new Date()
  },
  {
    id: '2',
    symbol: 'YT-USDC-26DEC2024',
    name: 'Yield Token USDC Dec 2024',
    price: 0.0189,
    change24h: -1.23,
    volume24h: 89000,
    marketCap: 1800000,
    apy: 6.78,
    maturity: '2024-12-26',
    lastUpdated: new Date()
  },
  {
    id: '3',
    symbol: 'YT-WETH-29MAR2025',
    name: 'Yield Token WETH Mar 2025',
    price: 0.0456,
    change24h: 5.67,
    volume24h: 234000,
    marketCap: 4200000,
    apy: 9.12,
    maturity: '2025-03-29',
    lastUpdated: new Date()
  },
  {
    id: '4',
    symbol: 'YT-DAI-29MAR2025',
    name: 'Yield Token DAI Mar 2025',
    price: 0.0298,
    change24h: 0.89,
    volume24h: 156000,
    marketCap: 3100000,
    apy: 7.23,
    maturity: '2025-03-29',
    lastUpdated: new Date()
  }
]

// Generate mock historical data
export const mockHistoricalData: Record<string, HistoricalData[]> = {}

mockAssets.forEach(asset => {
  const data: HistoricalData[] = []
  let currentPrice = asset.price
  
  for (let i = 30; i >= 0; i--) {
    const timestamp = subDays(new Date(), i)
    const volatility = 0.05 // 5% daily volatility
    const change = (Math.random() - 0.5) * volatility * 2
    
    const open = currentPrice
    const close = currentPrice * (1 + change)
    const high = Math.max(open, close) * (1 + Math.random() * 0.02)
    const low = Math.min(open, close) * (1 - Math.random() * 0.02)
    const volume = 50000 + Math.random() * 100000
    
    data.push({
      timestamp,
      price: close,
      volume,
      high,
      low,
      open,
      close
    })
    
    currentPrice = close
  }
  
  mockHistoricalData[asset.symbol] = data
})