import React from 'react'
import { YTAsset } from '../types'
import { formatCurrency, formatPercent } from '../utils/formatters'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface DataTableProps {
  assets: YTAsset[]
  onAssetClick?: (asset: YTAsset) => void
}

export default function DataTable({ assets, onAssetClick }: DataTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-800">
            <th className="text-left py-3 px-4 text-caption font-medium text-text-secondary">Asset</th>
            <th className="text-right py-3 px-4 text-caption font-medium text-text-secondary">Price</th>
            <th className="text-right py-3 px-4 text-caption font-medium text-text-secondary">24h Change</th>
            <th className="text-right py-3 px-4 text-caption font-medium text-text-secondary">APY</th>
            <th className="text-right py-3 px-4 text-caption font-medium text-text-secondary">Volume</th>
            <th className="text-right py-3 px-4 text-caption font-medium text-text-secondary">Maturity</th>
          </tr>
        </thead>
        <tbody>
          {assets.map((asset) => (
            <tr 
              key={asset.id}
              className="border-b border-gray-800/50 hover:bg-gray-800/30 cursor-pointer transition-colors"
              onClick={() => onAssetClick?.(asset)}
            >
              <td className="py-3 px-4">
                <div>
                  <div className="text-body font-medium text-text-primary">{asset.symbol}</div>
                  <div className="text-caption text-text-secondary">{asset.name}</div>
                </div>
              </td>
              <td className="text-right py-3 px-4">
                <div className="text-body font-medium text-text-primary">
                  {formatCurrency(asset.price)}
                </div>
              </td>
              <td className="text-right py-3 px-4">
                <div className={`flex items-center justify-end space-x-1 text-body font-medium ${
                  asset.change24h >= 0 ? 'text-positive' : 'text-negative'
                }`}>
                  {asset.change24h >= 0 ? (
                    <TrendingUp className="h-4 w-4" />
                  ) : (
                    <TrendingDown className="h-4 w-4" />
                  )}
                  <span>{formatPercent(asset.change24h)}</span>
                </div>
              </td>
              <td className="text-right py-3 px-4">
                <div className="text-body font-medium text-accent">
                  {formatPercent(asset.apy)}
                </div>
              </td>
              <td className="text-right py-3 px-4">
                <div className="text-body text-text-primary">
                  {formatCurrency(asset.volume24h, 0)}
                </div>
              </td>
              <td className="text-right py-3 px-4">
                <div className="text-caption text-text-secondary">
                  {new Date(asset.maturity).toLocaleDateString()}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}