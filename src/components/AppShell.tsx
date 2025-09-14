import React, { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  BarChart3, 
  Bell, 
  Home, 
  Settings, 
  TrendingUp,
  RefreshCw
} from 'lucide-react'
import { useData } from '../contexts/DataContext'

interface AppShellProps {
  children: ReactNode
}

export default function AppShell({ children }: AppShellProps) {
  const location = useLocation()
  const { refreshPrices, user } = useData()

  const navigation = [
    { name: 'Dashboard', href: '/', icon: Home },
    { name: 'Charts', href: '/charts', icon: BarChart3 },
    { name: 'Alerts', href: '/alerts', icon: Bell },
    { name: 'Settings', href: '/settings', icon: Settings },
  ]

  const isActive = (href: string) => location.pathname === href

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="bg-surface border-b border-gray-800">
        <div className="w-full px-4 lg:max-w-7xl lg:px-8 mx-auto">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <TrendingUp className="h-8 w-8 text-accent" />
                <span className="text-heading font-bold">Pendle Pulse</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={refreshPrices}
                className="p-2 text-text-secondary hover:text-text-primary transition-colors"
                title="Refresh prices"
              >
                <RefreshCw className="h-5 w-5" />
              </button>
              
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-positive rounded-full animate-pulse-slow"></div>
                <span className="text-caption text-text-secondary">Live</span>
              </div>
              
              <div className="px-3 py-1 bg-primary/20 text-primary rounded-md text-caption font-medium">
                {user?.subscriptionTier?.toUpperCase()}
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <nav className="w-64 bg-surface min-h-screen border-r border-gray-800 hidden lg:block">
          <div className="p-6">
            <ul className="space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon
                return (
                  <li key={item.name}>
                    <Link
                      to={item.href}
                      className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                        isActive(item.href)
                          ? 'bg-primary/20 text-primary'
                          : 'text-text-secondary hover:text-text-primary hover:bg-gray-800'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="text-body">{item.name}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        </nav>

        {/* Mobile Navigation */}
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-surface border-t border-gray-800 z-10">
          <div className="flex justify-around py-2">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex flex-col items-center p-2 ${
                    isActive(item.href)
                      ? 'text-primary'
                      : 'text-text-secondary'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="text-xs mt-1">{item.name}</span>
                </Link>
              )
            })}
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 lg:ml-0">
          <div className="w-full px-4 lg:max-w-7xl lg:px-8 mx-auto py-6 pb-20 lg:pb-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}