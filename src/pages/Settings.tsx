import React, { useState } from 'react'
import { useData } from '../contexts/DataContext'
import Card from '../components/Card'
import { User, Bell, CreditCard, Zap, Check } from 'lucide-react'

export default function Settings() {
  const { user } = useData()
  const [telegramToken, setTelegramToken] = useState('')
  const [slackWebhook, setSlackWebhook] = useState('')
  const [emailNotifications, setEmailNotifications] = useState(true)

  const subscriptionFeatures = {
    free: ['Up to 3 watchlists', '5 alerts', 'Email notifications', 'Basic charts'],
    premium: ['Unlimited watchlists', 'Unlimited alerts', 'Telegram integration', 'Advanced charts', 'Historical data'],
    pro: ['All Premium features', 'Slack integration', 'Webhook API', 'Priority support', 'Custom indicators']
  }

  const getCurrentPlan = () => user?.subscriptionTier || 'free'

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-display mb-2">Settings</h1>
        <p className="text-body text-text-secondary">
          Manage your account, notifications, and subscription
        </p>
      </div>

      {/* Account Settings */}
      <Card>
        <div className="p-6">
          <div className="flex items-center space-x-2 mb-6">
            <User className="h-5 w-5 text-primary" />
            <h2 className="text-heading">Account</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-caption font-medium text-text-secondary mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={user?.email || ''}
                readOnly
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-text-primary"
              />
            </div>

            <div>
              <label className="block text-caption font-medium text-text-secondary mb-2">
                User ID
              </label>
              <input
                type="text"
                value={user?.userId || ''}
                readOnly
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-text-primary"
              />
            </div>

            <div>
              <label className="block text-caption font-medium text-text-secondary mb-2">
                Member Since
              </label>
              <input
                type="text"
                value={user?.createdAt.toLocaleDateString() || ''}
                readOnly
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-text-primary"
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Notification Settings */}
      <Card>
        <div className="p-6">
          <div className="flex items-center space-x-2 mb-6">
            <Bell className="h-5 w-5 text-accent" />
            <h2 className="text-heading">Notifications</h2>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-body font-medium text-text-primary">Email Notifications</div>
                <div className="text-caption text-text-secondary">Receive alerts via email</div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={emailNotifications}
                  onChange={(e) => setEmailNotifications(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>

            <div>
              <label className="block text-caption font-medium text-text-secondary mb-2">
                Telegram Bot Token
              </label>
              <input
                type="password"
                value={telegramToken}
                onChange={(e) => setTelegramToken(e.target.value)}
                placeholder="Enter your Telegram bot token"
                className="w-full px-3 py-2 bg-bg border border-gray-700 rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                disabled={getCurrentPlan() === 'free'}
              />
              {getCurrentPlan() === 'free' && (
                <p className="text-caption text-negative mt-1">
                  Upgrade to Premium for Telegram integration
                </p>
              )}
            </div>

            <div>
              <label className="block text-caption font-medium text-text-secondary mb-2">
                Slack Webhook URL
              </label>
              <input
                type="password"
                value={slackWebhook}
                onChange={(e) => setSlackWebhook(e.target.value)}
                placeholder="Enter your Slack webhook URL"
                className="w-full px-3 py-2 bg-bg border border-gray-700 rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                disabled={getCurrentPlan() !== 'pro'}
              />
              {getCurrentPlan() !== 'pro' && (
                <p className="text-caption text-negative mt-1">
                  Upgrade to Pro for Slack integration
                </p>
              )}
            </div>

            <button className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors">
              Save Notification Settings
            </button>
          </div>
        </div>
      </Card>

      {/* Subscription Plans */}
      <Card>
        <div className="p-6">
          <div className="flex items-center space-x-2 mb-6">
            <CreditCard className="h-5 w-5 text-positive" />
            <h2 className="text-heading">Subscription</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.entries(subscriptionFeatures).map(([plan, features]) => {
              const isCurrentPlan = getCurrentPlan() === plan
              const prices = { free: '$0', premium: '$10', pro: '$25' }
              
              return (
                <div
                  key={plan}
                  className={`p-6 rounded-lg border transition-colors ${
                    isCurrentPlan
                      ? 'border-primary bg-primary/5'
                      : 'border-gray-700 hover:border-gray-600'
                  }`}
                >
                  <div className="text-center mb-6">
                    <div className="flex items-center justify-center space-x-2 mb-2">
                      <h3 className="text-subheading font-semibold capitalize">{plan}</h3>
                      {isCurrentPlan && (
                        <span className="px-2 py-1 bg-primary text-white rounded-md text-xs">
                          Current
                        </span>
                      )}
                    </div>
                    <div className="text-display font-bold text-primary mb-1">
                      {prices[plan as keyof typeof prices]}
                    </div>
                    <div className="text-caption text-text-secondary">per month</div>
                  </div>

                  <ul className="space-y-3 mb-6">
                    {features.map((feature, index) => (
                      <li key={index} className="flex items-center space-x-2">
                        <Check className="h-4 w-4 text-positive flex-shrink-0" />
                        <span className="text-caption text-text-primary">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    className={`w-full py-2 rounded-md transition-colors ${
                      isCurrentPlan
                        ? 'bg-gray-700 text-text-secondary cursor-not-allowed'
                        : 'bg-primary text-white hover:bg-primary/90'
                    }`}
                    disabled={isCurrentPlan}
                  >
                    {isCurrentPlan ? 'Current Plan' : `Upgrade to ${plan}`}
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </Card>

      {/* API Settings */}
      <Card>
        <div className="p-6">
          <div className="flex items-center space-x-2 mb-6">
            <Zap className="h-5 w-5 text-accent" />
            <h2 className="text-heading">API Access</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-caption font-medium text-text-secondary mb-2">
                API Key
              </label>
              <div className="flex space-x-2">
                <input
                  type="password"
                  value="pk_live_abcdef123456..."
                  readOnly
                  className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-text-primary"
                />
                <button className="px-4 py-2 bg-surface border border-gray-700 rounded-md text-text-secondary hover:text-text-primary transition-colors">
                  Copy
                </button>
              </div>
              {getCurrentPlan() !== 'pro' && (
                <p className="text-caption text-negative mt-1">
                  API access requires Pro subscription
                </p>
              )}
            </div>

            <div>
              <label className="block text-caption font-medium text-text-secondary mb-2">
                Webhook Endpoint
              </label>
              <input
                type="url"
                placeholder="https://your-app.com/webhooks/pendle-pulse"
                className="w-full px-3 py-2 bg-bg border border-gray-700 rounded-md text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
                disabled={getCurrentPlan() !== 'pro'}
              />
            </div>

            <button 
              className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={getCurrentPlan() !== 'pro'}
            >
              Save API Settings
            </button>
          </div>
        </div>
      </Card>
    </div>
  )
}