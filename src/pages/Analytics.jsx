import React, { useState } from 'react'
import { TrendingUp, Users, DollarSign, Target, Calendar } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import AnalyticsChart from '../components/AnalyticsChart'
import { useApp } from '../context/AppContext'

const Analytics = () => {
  const { campaigns } = useApp()
  const [selectedPeriod, setSelectedPeriod] = useState('30d')
  const [selectedCampaign, setSelectedCampaign] = useState('all')

  // Calculate overall metrics
  const totalReach = campaigns.reduce((sum, c) => sum + (c.metrics?.reach || 0), 0)
  const totalEngagement = campaigns.reduce((sum, c) => sum + (c.metrics?.engagement || 0), 0)
  const totalConversions = campaigns.reduce((sum, c) => sum + (c.metrics?.conversions || 0), 0)
  const totalSpend = campaigns.reduce((sum, c) => sum + c.budget, 0)
  const avgEngagementRate = totalReach > 0 ? ((totalEngagement / totalReach) * 100).toFixed(2) : 0
  const costPerConversion = totalConversions > 0 ? (totalSpend / totalConversions).toFixed(2) : 0
  const roi = totalSpend > 0 ? (((totalConversions * 50 - totalSpend) / totalSpend) * 100).toFixed(1) : 0

  // Mock chart data
  const reachData = [
    { name: 'Week 1', value: 12000 },
    { name: 'Week 2', value: 18000 },
    { name: 'Week 3', value: 22000 },
    { name: 'Week 4', value: 25000 },
  ]

  const engagementData = [
    { name: 'Mon', value: 340 },
    { name: 'Tue', value: 280 },
    { name: 'Wed', value: 450 },
    { name: 'Thu', value: 380 },
    { name: 'Fri', value: 520 },
    { name: 'Sat', value: 680 },
    { name: 'Sun', value: 420 },
  ]

  const conversionData = [
    { name: 'Instagram', value: 45 },
    { name: 'TikTok', value: 32 },
    { name: 'YouTube', value: 28 },
    { name: 'Twitter', value: 15 },
  ]

  const metrics = [
    {
      title: 'Total Reach',
      value: totalReach.toLocaleString(),
      change: '+12.5%',
      changeType: 'positive',
      icon: TrendingUp,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Engagement Rate',
      value: `${avgEngagementRate}%`,
      change: '+2.1%',
      changeType: 'positive',
      icon: Users,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Conversions',
      value: totalConversions.toLocaleString(),
      change: '+8.3%',
      changeType: 'positive',
      icon: Target,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      title: 'ROI',
      value: `${roi}%`,
      change: roi > 0 ? `+${roi}%` : `${roi}%`,
      changeType: roi > 0 ? 'positive' : 'negative',
      icon: DollarSign,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text">Analytics Dashboard</h1>
          <p className="text-gray-600">Track your campaign performance and ROI</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <select
            value={selectedCampaign}
            onChange={(e) => setSelectedCampaign(e.target.value)}
            className="p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="all">All Campaigns</option>
            {campaigns.map(campaign => (
              <option key={campaign.campaignId} value={campaign.campaignId}>
                {campaign.title}
              </option>
            ))}
          </select>
          
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon
          return (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{metric.title}</p>
                  <p className="text-2xl font-bold text-text mt-1">{metric.value}</p>
                  <div className="flex items-center mt-2">
                    <span className={`text-sm font-medium ${
                      metric.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {metric.change}
                    </span>
                    <span className="text-sm text-gray-500 ml-1">vs last period</span>
                  </div>
                </div>
                <div className={`p-3 rounded-full ${metric.bgColor}`}>
                  <Icon className={`h-6 w-6 ${metric.color}`} />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnalyticsChart
          title="Weekly Reach"
          data={reachData}
          variant="bar"
          dataKey="value"
          color="#3b82f6"
        />
        
        <AnalyticsChart
          title="Daily Engagement"
          data={engagementData}
          variant="line"
          dataKey="value"
          color="#10b981"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <AnalyticsChart
          title="Conversions by Platform"
          data={conversionData}
          variant="bar"
          dataKey="value"
          color="#8b5cf6"
        />
        
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4 text-text">Campaign Performance</h3>
          <div className="space-y-4">
            {campaigns.map((campaign) => {
              const conversionRate = campaign.metrics?.reach > 0 
                ? ((campaign.metrics.conversions / campaign.metrics.reach) * 100).toFixed(2)
                : 0
              
              return (
                <div key={campaign.campaignId} className="border-b border-gray-200 pb-4 last:border-b-0">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h4 className="font-medium text-text">{campaign.title}</h4>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span>Budget: ${campaign.budget.toLocaleString()}</span>
                        <span className={`px-2 py-1 rounded-full text-xs ${
                          campaign.status === 'active' 
                            ? 'bg-green-100 text-green-800'
                            : campaign.status === 'completed'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {campaign.status}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Conversion Rate</p>
                      <p className="font-semibold text-text">{conversionRate}%</p>
                    </div>
                  </div>
                  
                  {campaign.metrics && (
                    <div className="grid grid-cols-4 gap-4 text-center">
                      <div>
                        <p className="text-xs text-gray-500">Reach</p>
                        <p className="font-medium">{campaign.metrics.reach.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Engagement</p>
                        <p className="font-medium">{campaign.metrics.engagement.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Clicks</p>
                        <p className="font-medium">{campaign.metrics.clicks}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Conversions</p>
                        <p className="font-medium">{campaign.metrics.conversions}</p>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </Card>
      </div>

      {/* Performance Insights */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4 text-text">Performance Insights</h3>
        <div className="space-y-4">
          <div className="flex items-start space-x-3 p-4 bg-blue-50 rounded-lg">
            <TrendingUp className="h-5 w-5 text-blue-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-blue-900">Strong Performance</h4>
              <p className="text-sm text-blue-700">
                Your campaigns are performing {avgEngagementRate}% above industry average for engagement rate.
              </p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3 p-4 bg-green-50 rounded-lg">
            <DollarSign className="h-5 w-5 text-green-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-green-900">Cost Efficiency</h4>
              <p className="text-sm text-green-700">
                Your cost per conversion of ${costPerConversion} is competitive for your industry.
              </p>
            </div>
          </div>
          
          <div className="flex items-start space-x-3 p-4 bg-orange-50 rounded-lg">
            <Users className="h-5 w-5 text-orange-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-orange-900">Audience Engagement</h4>
              <p className="text-sm text-orange-700">
                Consider testing different content formats to further improve engagement rates.
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default Analytics