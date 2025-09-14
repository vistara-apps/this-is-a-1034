import React, { useState } from 'react'
import { useData } from '../contexts/DataContext'
import Card from '../components/Card'
import AlertConfigForm from '../components/AlertConfigForm'
import { Bell, Plus, Edit, Trash2, MessageSquare, Mail, Send } from 'lucide-react'
import { formatCurrency, formatPercent } from '../utils/formatters'
import { Alert } from '../types'

export default function Alerts() {
  const { alerts, assets, deleteAlert, updateAlert } = useData()
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [editingAlert, setEditingAlert] = useState<Alert | undefined>()

  const getAssetName = (symbol: string) => {
    return assets.find(asset => asset.symbol === symbol)?.name || symbol
  }

  const getNotificationIcon = (channel: string) => {
    switch (channel) {
      case 'telegram':
        return <Send className="h-4 w-4" />
      case 'slack':
        return <MessageSquare className="h-4 w-4" />
      default:
        return <Mail className="h-4 w-4" />
    }
  }

  const formatAlertCondition = (alert: Alert) => {
    if (alert.type === 'change') {
      return `${alert.percentageChange! >= 0 ? '+' : ''}${alert.percentageChange}% change`
    }
    return `${alert.type === 'above' ? 'Above' : 'Below'} ${formatCurrency(alert.threshold!)}`
  }

  const toggleAlert = (alertId: string, isActive: boolean) => {
    updateAlert(alertId, { isActive })
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-display mb-2">Price Alerts</h1>
          <p className="text-body text-text-secondary">
            Set up custom alerts to never miss important price movements
          </p>
        </div>
        
        <button
          onClick={() => setShowCreateForm(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
        >
          <Plus className="h-5 w-5" />
          <span>Create Alert</span>
        </button>
      </div>

      {/* Active Alerts */}
      <Card>
        <div className="p-6">
          <div className="flex items-center space-x-2 mb-6">
            <Bell className="h-5 w-5 text-accent" />
            <h2 className="text-heading">Active Alerts</h2>
            <span className="px-2 py-1 bg-accent/20 text-accent rounded-md text-caption font-medium">
              {alerts.filter(a => a.isActive).length}
            </span>
          </div>

          {alerts.length === 0 ? (
            <div className="text-center py-12">
              <Bell className="h-12 w-12 text-text-secondary mx-auto mb-4" />
              <div className="text-body text-text-secondary mb-2">No alerts configured</div>
              <button
                onClick={() => setShowCreateForm(true)}
                className="text-primary hover:text-primary/80"
              >
                Create your first alert
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {alerts.map(alert => (
                <div
                  key={alert.alertId}
                  className={`p-4 border rounded-lg transition-colors ${
                    alert.isActive 
                      ? 'border-gray-700 bg-surface/50' 
                      : 'border-gray-800 bg-gray-800/30 opacity-60'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="text-body font-medium text-text-primary">
                          {alert.symbol}
                        </div>
                        <div className="flex items-center space-x-1 text-text-secondary">
                          {getNotificationIcon(alert.notificationChannel)}
                          <span className="text-caption capitalize">
                            {alert.notificationChannel}
                          </span>
                        </div>
                      </div>
                      
                      <div className="text-caption text-text-secondary mb-1">
                        {getAssetName(alert.symbol)}
                      </div>
                      
                      <div className="text-caption font-medium text-text-primary">
                        {formatAlertCondition(alert)}
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => toggleAlert(alert.alertId, !alert.isActive)}
                        className={`px-3 py-1 rounded-md text-caption font-medium transition-colors ${
                          alert.isActive
                            ? 'bg-positive/20 text-positive hover:bg-positive/30'
                            : 'bg-gray-700 text-text-secondary hover:bg-gray-600'
                        }`}
                      >
                        {alert.isActive ? 'Active' : 'Paused'}
                      </button>
                      
                      <button
                        onClick={() => setEditingAlert(alert)}
                        className="p-2 text-text-secondary hover:text-text-primary hover:bg-gray-800 rounded-md transition-colors"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      
                      <button
                        onClick={() => deleteAlert(alert.alertId)}
                        className="p-2 text-text-secondary hover:text-negative hover:bg-negative/20 rounded-md transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </Card>

      {/* Alert Types Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="p-6 text-center">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Bell className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-subheading font-semibold mb-2">Price Alerts</h3>
            <p className="text-caption text-text-secondary">
              Get notified when prices cross your specified thresholds
            </p>
          </div>
        </Card>

        <Card>
          <div className="p-6 text-center">
            <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mx-auto mb-4">
              <MessageSquare className="h-6 w-6 text-accent" />
            </div>
            <h3 className="text-subheading font-semibold mb-2">Multi-Channel</h3>
            <p className="text-caption text-text-secondary">
              Receive alerts via Telegram, Slack, or email
            </p>
          </div>
        </Card>

        <Card>
          <div className="p-6 text-center">
            <div className="w-12 h-12 bg-positive/20 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Send className="h-6 w-6 text-positive" />
            </div>
            <h3 className="text-subheading font-semibold mb-2">Real-time</h3>
            <p className="text-caption text-text-secondary">
              Instant notifications as soon as conditions are met
            </p>
          </div>
        </Card>
      </div>

      {/* Create/Edit Alert Form */}
      {(showCreateForm || editingAlert) && (
        <AlertConfigForm
          onClose={() => {
            setShowCreateForm(false)
            setEditingAlert(undefined)
          }}
          editAlert={editingAlert}
        />
      )}
    </div>
  )
}