import React, { useState } from 'react'
import { useData } from '../contexts/DataContext'
import Card from '../components/Card'
import Chart from '../components/Chart'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { formatCurrency, formatPercent } from '../utils/formatters'

export default function Charts() {
  const { assets, historicalData } = useData()
  const [selectedAsset, setSelectedAsset] = useState(assets[0]?.symbol || '')
  const [timeframe, setTimeframe] = useState('30d')

  const asset = assets.find(a => a.symbol === selectedAsset)
  const chartData = historicalData[selectedAsset] || []

  // Filter data based on timeframe
  const getFilteredData = () => {
    const now = new Date()
    const days = timeframe === '7d' ? 7 : timeframe === '30d' ? 30 : 90
    const cutoff = new Date(now.getTime() - days * 24 * 60 * 60 * 1000)
    
    return chartData.filter(point => new Date(point.timestamp) >= cutoff)
  }

  const filteredData = getFilteredData()
  const priceChange = filteredData.length > 1 
    ? ((filteredData[filteredData.length - 1].price - filteredData[0].price) / filteredData[0].price) * 100
    : 0

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-display mb-2">Charts</h1>
        <p className="text-body text-text-secondary">
          Analyze historical price movements and trends for Yield Tokens
        </p>
      </div>

      {/* Asset Selection */}
      <Card>
        <div className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div>
                <label className="block text-caption font-medium text-text-secondary mb-2">
                  Select Asset
                </label>
                <select
                  value={selectedAsset}
                  onChange={(e) => setSelectedAsset(e.target.value)}
                  className="px-3 py-2 bg-bg border border-gray-700 rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary min-w-[200px]"
                >
                  {assets.map(asset => (
                    <option key={asset.id} value={asset.symbol}>
                      {asset.symbol}
                    </option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-caption font-medium text-text-secondary mb-2">
                  Timeframe
                </label>
                <select
                  value={timeframe}
                  onChange={(e) => setTimeframe(e.target.value)}
                  className="px-3 py-2 bg-bg border border-gray-700 rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="7d">7 Days</option>
                  <option value="30d">30 Days</option>
                  <option value="90d">90 Days</option>
                </select>
              </div>
            </div>

            {asset && (
              <div className="flex items-center space-x-6">
                <div className="text-center">
                  <div className="text-caption text-text-secondary">Current Price</div>
                  <div className="text-subheading font-bold text-text-primary">
                    {formatCurrency(asset.price)}
                  </div>
                </div>
                
                <div className="text-center">
                  <div className="text-caption text-text-secondary">Period Change</div>
                  <div className={`flex items-center space-x-1 text-subheading font-bold ${
                    priceChange >= 0 ? 'text-positive' : 'text-negative'
                  }`}>
                    {priceChange >= 0 ? (
                      <TrendingUp className="h-5 w-5" />
                    ) : (
                      <TrendingDown className="h-5 w-5" />
                    )}
                    <span>{formatPercent(priceChange)}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </Card>

      {/* Price Chart */}
      <Card>
        <div className="p-6">
          <div className="mb-4">
            <h2 className="text-heading mb-1">Price History</h2>
            <p className="text-caption text-text-secondary">
              {asset?.name} price movement over {timeframe}
            </p>
          </div>
          
          {filteredData.length > 0 ? (
            <Chart data={filteredData} height={400} />
          ) : (
            <div className="flex items-center justify-center h-64 text-text-secondary">
              <div className="text-center">
                <TrendingUp className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <div>No chart data available</div>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Asset Details */}
      {asset && (
        <Card>
          <div className="p-6">
            <h2 className="text-heading mb-4">Asset Details</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <div className="text-caption text-text-secondary mb-1">Current APY</div>
                <div className="text-subheading font-semibold text-accent">
                  {formatPercent(asset.apy)}
                </div>
              </div>
              
              <div>
                <div className="text-caption text-text-secondary mb-1">24h Volume</div>
                <div className="text-subheading font-semibold text-text-primary">
                  {formatCurrency(asset.volume24h, 0)}
                </div>
              </div>
              
              <div>
                <div className="text-caption text-text-secondary mb-1">Market Cap</div>
                <div className="text-subheading font-semibold text-text-primary">
                  {formatCurrency(asset.marketCap, 0)}
                </div>
              </div>
              
              <div>
                <div className="text-caption text-text-secondary mb-1">Maturity Date</div>
                <div className="text-subheading font-semibold text-text-primary">
                  {new Date(asset.maturity).toLocaleDateString()}
                </div>
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}