import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { HistoricalData } from '../types'
import { formatCurrency } from '../utils/formatters'

interface ChartProps {
  data: HistoricalData[]
  variant?: 'line' | 'candlestick'
  height?: number
}

export default function Chart({ data, variant = 'line', height = 300 }: ChartProps) {
  const formatTooltip = (value: any, name: string) => {
    if (name === 'price') {
      return [formatCurrency(value), 'Price']
    }
    return [value, name]
  }

  const formatXAxis = (tickItem: any) => {
    return new Date(tickItem).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  return (
    <div style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 14% 20%)" />
          <XAxis 
            dataKey="timestamp" 
            tickFormatter={formatXAxis}
            stroke="hsl(220 14% 70%)"
            fontSize={12}
          />
          <YAxis 
            stroke="hsl(220 14% 70%)"
            fontSize={12}
            tickFormatter={(value) => formatCurrency(value, 4)}
          />
          <Tooltip 
            formatter={formatTooltip}
            contentStyle={{
              backgroundColor: 'hsl(220 14% 12%)',
              border: '1px solid hsl(220 14% 20%)',
              borderRadius: '8px',
              color: 'hsl(0 0% 98%)'
            }}
            labelFormatter={(label) => new Date(label).toLocaleDateString()}
          />
          <Line 
            type="monotone" 
            dataKey="price" 
            stroke="hsl(170 70% 53%)" 
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: 'hsl(170 70% 53%)' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}