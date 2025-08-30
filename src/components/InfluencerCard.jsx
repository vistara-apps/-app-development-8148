import React from 'react'
import { Instagram, Youtube, Star, Users, TrendingUp } from 'lucide-react'
import Card from './Card'
import Button from './Button'
import { useApp } from '../context/AppContext'

const InfluencerCard = ({ influencer, variant = 'detailed' }) => {
  const { selectedInfluencers, toggleInfluencerSelection } = useApp()
  const isSelected = selectedInfluencers.find(inf => inf.influencerId === influencer.influencerId)

  const getSocialIcon = (platform) => {
    switch (platform) {
      case 'instagram': return Instagram
      case 'youtube': return Youtube
      default: return Users
    }
  }

  const getVettingScoreColor = (score) => {
    if (score >= 90) return 'text-green-600 bg-green-100'
    if (score >= 80) return 'text-yellow-600 bg-yellow-100'
    return 'text-red-600 bg-red-100'
  }

  if (variant === 'compact') {
    return (
      <Card className="p-4" hover>
        <div className="flex items-center space-x-3">
          <img
            src={influencer.avatar}
            alt={influencer.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="flex-1">
            <h3 className="font-medium text-text">{influencer.name}</h3>
            <p className="text-sm text-gray-600">{influencer.niche}</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium">{influencer.audienceSize.toLocaleString()}</p>
            <p className="text-xs text-gray-500">followers</p>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <Card className="p-6" hover>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <img
            src={influencer.avatar}
            alt={influencer.name}
            className="w-16 h-16 rounded-full object-cover"
          />
          <div>
            <h3 className="text-lg font-semibold text-text">{influencer.name}</h3>
            <p className="text-gray-600">{influencer.niche}</p>
            <div className="flex items-center space-x-2 mt-1">
              {Object.entries(influencer.socialLinks).map(([platform, handle]) => {
                const Icon = getSocialIcon(platform)
                return (
                  <div key={platform} className="flex items-center text-xs text-gray-500">
                    <Icon className="h-3 w-3 mr-1" />
                    {handle}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
        
        <div className={`px-3 py-1 rounded-full text-sm font-medium ${getVettingScoreColor(influencer.vettingScore)}`}>
          <Star className="h-4 w-4 inline mr-1" />
          {influencer.vettingScore}
        </div>
      </div>

      <p className="text-gray-700 mb-4">{influencer.bio}</p>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="flex items-center space-x-2">
          <Users className="h-4 w-4 text-gray-500" />
          <div>
            <p className="text-sm text-gray-600">Followers</p>
            <p className="font-medium">{influencer.audienceSize.toLocaleString()}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <TrendingUp className="h-4 w-4 text-gray-500" />
          <div>
            <p className="text-sm text-gray-600">Engagement</p>
            <p className="font-medium">{influencer.engagementRate}%</p>
          </div>
        </div>
      </div>

      {influencer.portfolio.length > 0 && (
        <div className="mb-4">
          <p className="text-sm text-gray-600 mb-2">Previous Collaborations</p>
          <div className="flex flex-wrap gap-2">
            {influencer.portfolio.slice(0, 3).map((brand, index) => (
              <span key={index} className="px-2 py-1 bg-gray-100 text-xs rounded-full">
                {brand}
              </span>
            ))}
          </div>
        </div>
      )}

      <Button
        variant={isSelected ? 'accent' : 'outline'}
        onClick={() => toggleInfluencerSelection(influencer)}
        className="w-full"
      >
        {isSelected ? 'Selected' : 'Select Influencer'}
      </Button>
    </Card>
  )
}

export default InfluencerCard