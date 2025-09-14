import React, { useState } from 'react'
import { useData } from '../contexts/DataContext'
import Card from '../components/Card'
import DataTable from '../components/DataTable'
import { Plus, Eye, EyeOff } from 'lucide-react'
import { formatCurrency, formatPercent } from '../utils/formatters'

export default function Dashboard() {
  const { assets, watchlists, addToWatchlist, removeFromWatchlist, createWatchlist } = useData()
  const [selectedWatchlistId, setSelectedWatchlistId] = useState(watchlists[0]?.watchlistId || '')
  const [showNewWatchlistForm, setShowNewWatchlistForm] = useState(false)
  const [newWatchlistName, setNewWatchlistName] = useState('')
  const [showAddAssetForm, setShowAddAssetForm] = useState(false)

  const selectedWatchlist = watchlists.find(wl => wl.watchlistId === selectedWatchlistId)
  const watchlistAssets = assets.filter(asset => 
    selectedWatchlist?.assetSymbols.includes(asset.symbol)
  )

  const totalValue = watchlistAssets.reduce((sum, asset) => sum + asset.price * 1000, 0) // Mock 1000 tokens each
  const totalChange = watchlistAssets.length > 0 
    ? watchlistAssets.reduce((sum, asset) => sum + asset.change24h, 0) / watchlistAssets.length 
    : 0

  const handleCreateWatchlist = (e: React.FormEvent) => {
    e.preventDefault()
    if (newWatchlistName.trim()) {
      createWatchlist(newWatchlistName.trim())
      setNewWatchlistName('')
      setShowNewWatchlistForm(false)
    }
  }

  const handleAddAsset = (symbol: string) => {
    if (selectedWatchlistId) {
      addToWatchlist(selectedWatchlistId, symbol)
      setShowAddAssetForm(false)
    }
  }

  const availableAssets = assets.filter(asset => 
    !selectedWatchlist?.assetSymbols.includes(asset.symbol)
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-display mb-2">Dashboard</h1>
        <p className="text-body text-text-secondary">
          Monitor your Yield Token portfolio and track real-time prices
        </p>
      </div>

      {/* Portfolio Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="p-6">
            <div className="text-caption text-text-secondary mb-1">Total Portfolio Value</div>
            <div className="text-heading font-bold text-text-primary">
              {formatCurrency(totalValue, 0)}
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="p-6">
            <div className="text-caption text-text-secondary mb-1">24h Change</div>
            <div className={`text-heading font-bold ${
              totalChange >= 0 ? 'text-positive' : 'text-negative'
            }`}>
              {formatPercent(totalChange)}
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="p-6">
            <div className="text-caption text-text-secondary mb-1">Assets Tracked</div>
            <div className="text-heading font-bold text-text-primary">
              {watchlistAssets.length}
            </div>
          </div>
        </Card>
      </div>

      {/* Watchlists */}
      <Card>
        <div className="p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
            <div className="flex items-center space-x-4">
              <h2 className="text-heading">Watchlists</h2>
              <select
                value={selectedWatchlistId}
                onChange={(e) => setSelectedWatchlistId(e.target.value)}
                className="px-3 py-1 bg-bg border border-gray-700 rounded-md text-text-primary text-caption focus:outline-none focus:ring-2 focus:ring-primary"
              >
                {watchlists.map(watchlist => (
                  <option key={watchlist.watchlistId} value={watchlist.watchlistId}>
                    {watchlist.name}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="flex space-x-2">
              <button
                onClick={() => setShowNewWatchlistForm(true)}
                className="flex items-center space-x-2 px-3 py-1 bg-surface border border-gray-700 rounded-md text-text-secondary hover:text-text-primary hover:bg-gray-800 transition-colors text-caption"
              >
                <Plus className="h-4 w-4" />
                <span>New List</span>
              </button>
              
              <button
                onClick={() => setShowAddAssetForm(true)}
                disabled={!selectedWatchlistId}
                className="flex items-center space-x-2 px-3 py-1 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors text-caption disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Plus className="h-4 w-4" />
                <span>Add Asset</span>
              </button>
            </div>
          </div>

          {watchlistAssets.length > 0 ? (
            <DataTable 
              assets={watchlistAssets}
              onAssetClick={(asset) => {
                // Could navigate to asset detail view
                console.log('Asset clicked:', asset.symbol)
              }}
            />
          ) : (
            <div className="text-center py-12">
              <Eye className="h-12 w-12 text-text-secondary mx-auto mb-4" />
              <div className="text-body text-text-secondary mb-2">No assets in this watchlist</div>
              <button
                onClick={() => setShowAddAssetForm(true)}
                className="text-primary hover:text-primary/80"
              >
                Add your first asset
              </button>
            </div>
          )}
        </div>
      </Card>

      {/* New Watchlist Form Modal */}
      {showNewWatchlistForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-lg border border-gray-800 w-full max-w-md">
            <div className="p-6">
              <h3 className="text-heading mb-4">Create New Watchlist</h3>
              <form onSubmit={handleCreateWatchlist}>
                <input
                  type="text"
                  value={newWatchlistName}
                  onChange={(e) => setNewWatchlistName(e.target.value)}
                  placeholder="Watchlist name"
                  className="w-full px-3 py-2 bg-bg border border-gray-700 rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary mb-4"
                  autoFocus
                />
                <div className="flex space-x-3">
                  <button
                    type="button"
                    onClick={() => setShowNewWatchlistForm(false)}
                    className="flex-1 px-4 py-2 text-text-secondary border border-gray-700 rounded-md hover:bg-gray-800 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
                  >
                    Create
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Add Asset Form Modal */}
      {showAddAssetForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-lg border border-gray-800 w-full max-w-md">
            <div className="p-6">
              <h3 className="text-heading mb-4">Add Asset to Watchlist</h3>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {availableAssets.map(asset => (
                  <button
                    key={asset.id}
                    onClick={() => handleAddAsset(asset.symbol)}
                    className="w-full text-left p-3 border border-gray-700 rounded-md hover:bg-gray-800 transition-colors"
                  >
                    <div className="text-body font-medium text-text-primary">{asset.symbol}</div>
                    <div className="text-caption text-text-secondary">{asset.name}</div>
                  </button>
                ))}
                {availableAssets.length === 0 && (
                  <div className="text-center py-4 text-text-secondary">
                    All assets are already in this watchlist
                  </div>
                )}
              </div>
              <button
                onClick={() => setShowAddAssetForm(false)}
                className="w-full mt-4 px-4 py-2 text-text-secondary border border-gray-700 rounded-md hover:bg-gray-800 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}