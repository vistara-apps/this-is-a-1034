import React, { useState } from 'react'
import { Alert } from '../types'
import { useData } from '../contexts/DataContext'
import { X } from 'lucide-react'

interface AlertConfigFormProps {
  onClose: () => void
  editAlert?: Alert
}

export default function AlertConfigForm({ onClose, editAlert }: AlertConfigFormProps) {
  const { assets, createAlert, updateAlert } = useData()
  const [formData, setFormData] = useState({
    symbol: editAlert?.symbol || '',
    type: editAlert?.type || 'above' as 'above' | 'below' | 'change',
    threshold: editAlert?.threshold || 0,
    percentageChange: editAlert?.percentageChange || 0,
    notificationChannel: editAlert?.notificationChannel || 'email' as 'telegram' | 'slack' | 'email'
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const alertData = {
      ...formData,
      isActive: true,
      threshold: formData.type !== 'change' ? formData.threshold : undefined,
      percentageChange: formData.type === 'change' ? formData.percentageChange : undefined
    }

    if (editAlert) {
      updateAlert(editAlert.alertId, alertData)
    } else {
      createAlert(alertData)
    }
    
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg border border-gray-800 w-full max-w-md">
        <div className="flex justify-between items-center p-6 border-b border-gray-800">
          <h2 className="text-heading">
            {editAlert ? 'Edit Alert' : 'Create Alert'}
          </h2>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-text-primary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-caption font-medium text-text-primary mb-2">
              Asset
            </label>
            <select
              value={formData.symbol}
              onChange={(e) => setFormData(prev => ({ ...prev, symbol: e.target.value }))}
              className="w-full px-3 py-2 bg-bg border border-gray-700 rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
              required
            >
              <option value="">Select an asset</option>
              {assets.map(asset => (
                <option key={asset.id} value={asset.symbol}>
                  {asset.symbol}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-caption font-medium text-text-primary mb-2">
              Alert Type
            </label>
            <select
              value={formData.type}
              onChange={(e) => setFormData(prev => ({ ...prev, type: e.target.value as any }))}
              className="w-full px-3 py-2 bg-bg border border-gray-700 rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="above">Price Above</option>
              <option value="below">Price Below</option>
              <option value="change">Percentage Change</option>
            </select>
          </div>

          {formData.type !== 'change' ? (
            <div>
              <label className="block text-caption font-medium text-text-primary mb-2">
                Price Threshold
              </label>
              <input
                type="number"
                step="0.0001"
                value={formData.threshold}
                onChange={(e) => setFormData(prev => ({ ...prev, threshold: parseFloat(e.target.value) }))}
                className="w-full px-3 py-2 bg-bg border border-gray-700 rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
          ) : (
            <div>
              <label className="block text-caption font-medium text-text-primary mb-2">
                Percentage Change (%)
              </label>
              <input
                type="number"
                step="0.1"
                value={formData.percentageChange}
                onChange={(e) => setFormData(prev => ({ ...prev, percentageChange: parseFloat(e.target.value) }))}
                className="w-full px-3 py-2 bg-bg border border-gray-700 rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>
          )}

          <div>
            <label className="block text-caption font-medium text-text-primary mb-2">
              Notification Channel
            </label>
            <select
              value={formData.notificationChannel}
              onChange={(e) => setFormData(prev => ({ ...prev, notificationChannel: e.target.value as any }))}
              className="w-full px-3 py-2 bg-bg border border-gray-700 rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="email">Email</option>
              <option value="telegram">Telegram</option>
              <option value="slack">Slack</option>
            </select>
          </div>

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 text-text-secondary border border-gray-700 rounded-md hover:bg-gray-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
            >
              {editAlert ? 'Update' : 'Create'} Alert
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}