import React from 'react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import Card from './Card'

const AnalyticsChart = ({ 
  title, 
  data, 
  variant = 'bar', 
  dataKey, 
  color = '#3b82f6' 
}) => {
  const Chart = variant === 'bar' ? BarChart : LineChart
  const ChartElement = variant === 'bar' ? Bar : Line

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4 text-text">{title}</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <Chart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis 
              dataKey="name" 
              stroke="#6b7280"
              fontSize={12}
            />
            <YAxis 
              stroke="#6b7280"
              fontSize={12}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: '#ffffff',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }}
            />
            <ChartElement 
              dataKey={dataKey}
              fill={color}
              stroke={color}
              strokeWidth={variant === 'line' ? 3 : 0}
              radius={variant === 'bar' ? [4, 4, 0, 0] : 0}
            />
          </Chart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}

export default AnalyticsChart