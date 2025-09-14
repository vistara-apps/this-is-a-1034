import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { YTAsset, Watchlist, Alert, User, HistoricalData } from '../types'
import { mockAssets, mockHistoricalData } from '../utils/mockData'

interface DataContextType {
  assets: YTAsset[]
  watchlists: Watchlist[]
  alerts: Alert[]
  user: User | null
  historicalData: Record<string, HistoricalData[]>
  addToWatchlist: (watchlistId: string, symbol: string) => void
  removeFromWatchlist: (watchlistId: string, symbol: string) => void
  createWatchlist: (name: string) => void
  deleteWatchlist: (watchlistId: string) => void
  createAlert: (alert: Omit<Alert, 'alertId' | 'userId' | 'createdAt'>) => void
  updateAlert: (alertId: string, updates: Partial<Alert>) => void
  deleteAlert: (alertId: string) => void
  refreshPrices: () => void
}

const DataContext = createContext<DataContextType | undefined>(undefined)

export function useData() {
  const context = useContext(DataContext)
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}

interface DataProviderProps {
  children: ReactNode
}

export function DataProvider({ children }: DataProviderProps) {
  const [assets, setAssets] = useState<YTAsset[]>(mockAssets)
  const [watchlists, setWatchlists] = useState<Watchlist[]>([
    {
      watchlistId: '1',
      userId: 'user1',
      name: 'My Portfolio',
      assetSymbols: ['YT-stETH-26DEC2024', 'YT-USDC-26DEC2024'],
      createdAt: new Date()
    }
  ])
  const [alerts, setAlerts] = useState<Alert[]>([])
  const [user] = useState<User>({
    userId: 'user1',
    email: 'trader@example.com',
    subscriptionTier: 'premium',
    createdAt: new Date()
  })
  const [historicalData] = useState<Record<string, HistoricalData[]>>(mockHistoricalData)

  // Simulate real-time price updates
  useEffect(() => {
    const interval = setInterval(() => {
      setAssets(prev => prev.map(asset => ({
        ...asset,
        price: asset.price * (1 + (Math.random() - 0.5) * 0.02), // ±1% random change
        change24h: asset.change24h + (Math.random() - 0.5) * 0.5,
        lastUpdated: new Date()
      })))
    }, 5000) // Update every 5 seconds

    return () => clearInterval(interval)
  }, [])

  const addToWatchlist = (watchlistId: string, symbol: string) => {
    setWatchlists(prev => prev.map(wl => 
      wl.watchlistId === watchlistId 
        ? { ...wl, assetSymbols: [...wl.assetSymbols, symbol] }
        : wl
    ))
  }

  const removeFromWatchlist = (watchlistId: string, symbol: string) => {
    setWatchlists(prev => prev.map(wl => 
      wl.watchlistId === watchlistId 
        ? { ...wl, assetSymbols: wl.assetSymbols.filter(s => s !== symbol) }
        : wl
    ))
  }

  const createWatchlist = (name: string) => {
    const newWatchlist: Watchlist = {
      watchlistId: Date.now().toString(),
      userId: user?.userId || '',
      name,
      assetSymbols: [],
      createdAt: new Date()
    }
    setWatchlists(prev => [...prev, newWatchlist])
  }

  const deleteWatchlist = (watchlistId: string) => {
    setWatchlists(prev => prev.filter(wl => wl.watchlistId !== watchlistId))
  }

  const createAlert = (alert: Omit<Alert, 'alertId' | 'userId' | 'createdAt'>) => {
    const newAlert: Alert = {
      ...alert,
      alertId: Date.now().toString(),
      userId: user?.userId || '',
      createdAt: new Date()
    }
    setAlerts(prev => [...prev, newAlert])
  }

  const updateAlert = (alertId: string, updates: Partial<Alert>) => {
    setAlerts(prev => prev.map(alert => 
      alert.alertId === alertId ? { ...alert, ...updates } : alert
    ))
  }

  const deleteAlert = (alertId: string) => {
    setAlerts(prev => prev.filter(alert => alert.alertId !== alertId))
  }

  const refreshPrices = () => {
    setAssets(prev => prev.map(asset => ({
      ...asset,
      lastUpdated: new Date()
    })))
  }

  return (
    <DataContext.Provider value={{
      assets,
      watchlists,
      alerts,
      user,
      historicalData,
      addToWatchlist,
      removeFromWatchlist,
      createWatchlist,
      deleteWatchlist,
      createAlert,
      updateAlert,
      deleteAlert,
      refreshPrices
    }}>
      {children}
    </DataContext.Provider>
  )
}