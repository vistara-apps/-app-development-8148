import React, { useState } from 'react'
import { Search, Filter, Star, Users } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import InfluencerCard from '../components/InfluencerCard'
import { useApp } from '../context/AppContext'
import { Link } from 'react-router-dom'

const InfluencerMarketplace = () => {
  const { influencers, selectedInfluencers } = useApp()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedNiche, setSelectedNiche] = useState('all')
  const [minFollowers, setMinFollowers] = useState(0)
  const [minEngagement, setMinEngagement] = useState(0)
  const [minVettingScore, setMinVettingScore] = useState(0)
  const [showFilters, setShowFilters] = useState(false)

  const niches = [...new Set(influencers.map(inf => inf.niche))]

  const filteredInfluencers = influencers.filter(influencer => {
    const matchesSearch = influencer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         influencer.niche.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesNiche = selectedNiche === 'all' || influencer.niche === selectedNiche
    const matchesFollowers = influencer.audienceSize >= minFollowers
    const matchesEngagement = influencer.engagementRate >= minEngagement
    const matchesVetting = influencer.vettingScore >= minVettingScore

    return matchesSearch && matchesNiche && matchesFollowers && matchesEngagement && matchesVetting
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text">Influencer Marketplace</h1>
          <p className="text-gray-600">Discover and connect with verified micro-influencers</p>
        </div>
        
        {selectedInfluencers.length > 0 && (
          <Link to="/create-campaign">
            <Button variant="accent" size="large">
              Create Campaign ({selectedInfluencers.length})
            </Button>
          </Link>
        )}
      </div>

      {/* Search and Filters */}
      <Card className="p-6">
        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search influencers by name or niche..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2"
            >
              <Filter className="h-4 w-4" />
              <span>Filters</span>
            </Button>
          </div>

          {showFilters && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-gray-200">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Niche
                </label>
                <select
                  value={selectedNiche}
                  onChange={(e) => setSelectedNiche(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value="all">All Niches</option>
                  {niches.map(niche => (
                    <option key={niche} value={niche}>{niche}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Min. Followers
                </label>
                <select
                  value={minFollowers}
                  onChange={(e) => setMinFollowers(Number(e.target.value))}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value={0}>Any</option>
                  <option value={10000}>10K+</option>
                  <option value={25000}>25K+</option>
                  <option value={50000}>50K+</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Min. Engagement Rate
                </label>
                <select
                  value={minEngagement}
                  onChange={(e) => setMinEngagement(Number(e.target.value))}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value={0}>Any</option>
                  <option value={2}>2%+</option>
                  <option value={3}>3%+</option>
                  <option value={4}>4%+</option>
                  <option value={5}>5%+</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Min. Vetting Score
                </label>
                <select
                  value={minVettingScore}
                  onChange={(e) => setMinVettingScore(Number(e.target.value))}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                >
                  <option value={0}>Any</option>
                  <option value={70}>70+</option>
                  <option value={80}>80+</option>
                  <option value={90}>90+</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Results Summary */}
      <div className="flex items-center justify-between">
        <p className="text-gray-600">
          Showing {filteredInfluencers.length} of {influencers.length} influencers
        </p>
        
        {selectedInfluencers.length > 0 && (
          <div className="flex items-center space-x-2 text-sm">
            <Users className="h-4 w-4 text-accent" />
            <span className="text-accent font-medium">
              {selectedInfluencers.length} selected
            </span>
          </div>
        )}
      </div>

      {/* Influencer Grid */}
      {filteredInfluencers.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredInfluencers.map((influencer) => (
            <InfluencerCard
              key={influencer.influencerId}
              influencer={influencer}
              variant="detailed"
            />
          ))}
        </div>
      ) : (
        <Card className="p-8 text-center">
          <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-text mb-2">No influencers found</h3>
          <p className="text-gray-600 mb-4">Try adjusting your search criteria or filters</p>
          <Button 
            variant="outline"
            onClick={() => {
              setSearchTerm('')
              setSelectedNiche('all')
              setMinFollowers(0)
              setMinEngagement(0)
              setMinVettingScore(0)
            }}
          >
            Clear Filters
          </Button>
        </Card>
      )}
    </div>
  )
}

export default InfluencerMarketplace