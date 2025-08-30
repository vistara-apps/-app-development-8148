import React from 'react'
import { TrendingUp, Users, DollarSign, Target } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import InfluencerCard from '../components/InfluencerCard'
import { useApp } from '../context/AppContext'
import { Link } from 'react-router-dom'

const Dashboard = () => {
  const { campaigns, influencers } = useApp()

  const activeCampaigns = campaigns.filter(c => c.status === 'active')
  const totalReach = campaigns.reduce((sum, c) => sum + (c.metrics?.reach || 0), 0)
  const totalConversions = campaigns.reduce((sum, c) => sum + (c.metrics?.conversions || 0), 0)
  const totalSpend = campaigns.reduce((sum, c) => sum + c.budget, 0)

  const stats = [
    {
      title: 'Active Campaigns',
      value: activeCampaigns.length,
      icon: Target,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'Total Reach',
      value: totalReach.toLocaleString(),
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Conversions',
      value: totalConversions,
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    },
    {
      title: 'Total Spend',
      value: `$${totalSpend.toLocaleString()}`,
      icon: DollarSign,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="gradient-bg rounded-lg p-8 text-white">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold mb-4">
            Don't bring your 'A' game for Micro-Influencers
          </h1>
          <p className="text-xl mb-6 text-blue-100">
            AdSimple is the easiest way to find and work with authentic micro-influencers who actually convert.
          </p>
          <div className="flex space-x-4">
            <Link to="/marketplace">
              <Button variant="accent" size="large">
                Find Influencers
              </Button>
            </Link>
            <Link to="/create-campaign">
              <Button variant="outline" size="large" className="text-white border-white hover:bg-white hover:text-navy">
                Create Campaign
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-text mt-1">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-full ${stat.bgColor}`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Recent Campaigns */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-text">Recent Campaigns</h2>
          <Link to="/analytics">
            <Button variant="outline">View All Analytics</Button>
          </Link>
        </div>

        {campaigns.length > 0 ? (
          <div className="grid gap-6">
            {campaigns.slice(0, 3).map((campaign) => (
              <Card key={campaign.campaignId} className="p-6" hover>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-text">{campaign.title}</h3>
                    <p className="text-gray-600">{campaign.description}</p>
                    <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                      <span>Budget: ${campaign.budget.toLocaleString()}</span>
                      <span>•</span>
                      <span>{campaign.startDate} - {campaign.endDate}</span>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    campaign.status === 'active' 
                      ? 'bg-green-100 text-green-800'
                      : campaign.status === 'completed'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {campaign.status}
                  </span>
                </div>
                
                {campaign.metrics && (
                  <div className="grid grid-cols-4 gap-4 pt-4 border-t border-gray-200">
                    <div>
                      <p className="text-sm text-gray-600">Reach</p>
                      <p className="font-semibold">{campaign.metrics.reach.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Engagement</p>
                      <p className="font-semibold">{campaign.metrics.engagement.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Clicks</p>
                      <p className="font-semibold">{campaign.metrics.clicks}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Conversions</p>
                      <p className="font-semibold">{campaign.metrics.conversions}</p>
                    </div>
                  </div>
                )}
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-8 text-center">
            <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-text mb-2">No campaigns yet</h3>
            <p className="text-gray-600 mb-4">Create your first influencer campaign to get started</p>
            <Link to="/create-campaign">
              <Button variant="primary">Create Your First Campaign</Button>
            </Link>
          </Card>
        )}
      </div>

      {/* Top Influencers */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-text">Top Influencers</h2>
          <Link to="/marketplace">
            <Button variant="outline">Browse All</Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {influencers.slice(0, 3).map((influencer) => (
            <InfluencerCard
              key={influencer.influencerId}
              influencer={influencer}
              variant="compact"
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard