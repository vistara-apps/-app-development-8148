import React, { createContext, useContext, useState } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

// Mock data
const mockInfluencers = [
  {
    influencerId: 1,
    name: "Sarah Johnson",
    niche: "Fashion & Lifestyle",
    socialLinks: { instagram: "@sarahjstyle", tiktok: "@sarahj" },
    audienceSize: 25000,
    engagementRate: 4.2,
    vettingScore: 92,
    bio: "Fashion enthusiast sharing daily outfit inspiration and lifestyle tips",
    portfolio: ["Fashion Nova", "Zara", "H&M"],
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face"
  },
  {
    influencerId: 2,
    name: "Mike Chen",
    niche: "Tech & Gadgets",
    socialLinks: { youtube: "@techmikechen", twitter: "@miketech" },
    audienceSize: 18500,
    engagementRate: 5.1,
    vettingScore: 88,
    bio: "Tech reviewer helping you find the best gadgets for your needs",
    portfolio: ["Samsung", "OnePlus", "Anker"],
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  },
  {
    influencerId: 3,
    name: "Emma Rodriguez",
    niche: "Health & Fitness",
    socialLinks: { instagram: "@emmafit", youtube: "@emmafitness" },
    audienceSize: 32000,
    engagementRate: 3.8,
    vettingScore: 95,
    bio: "Certified personal trainer sharing workout routines and healthy recipes",
    portfolio: ["Nike", "Protein World", "MyFitnessPal"],
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
  },
  {
    influencerId: 4,
    name: "David Kim",
    niche: "Food & Cooking",
    socialLinks: { instagram: "@davidcooks", tiktok: "@chefDavid" },
    audienceSize: 28500,
    engagementRate: 4.7,
    vettingScore: 90,
    bio: "Home chef sharing easy recipes and cooking tips for busy families",
    portfolio: ["HelloFresh", "Blue Apron", "Williams Sonoma"],
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
  }
]

const mockCampaigns = [
  {
    campaignId: 1,
    title: "Summer Fashion Collection",
    description: "Promote our new summer collection to fashion-conscious millennials",
    startDate: "2024-06-01",
    endDate: "2024-06-30",
    budget: 5000,
    status: "active",
    influencers: [mockInfluencers[0]],
    metrics: {
      reach: 45000,
      engagement: 1890,
      clicks: 324,
      conversions: 28
    }
  },
  {
    campaignId: 2,
    title: "Tech Product Launch",
    description: "Launch our new wireless earbuds to tech enthusiasts",
    startDate: "2024-05-15",
    endDate: "2024-06-15",
    budget: 3500,
    status: "completed",
    influencers: [mockInfluencers[1]],
    metrics: {
      reach: 32000,
      engagement: 1632,
      clicks: 458,
      conversions: 52
    }
  }
]

export const AppProvider = ({ children }) => {
  const [user] = useState({
    userId: 1,
    email: "user@example.com",
    subscriptionPlan: "Pro",
    createdAt: "2024-01-15"
  })

  const [influencers] = useState(mockInfluencers)
  const [campaigns, setCampaigns] = useState(mockCampaigns)
  const [selectedInfluencers, setSelectedInfluencers] = useState([])

  const addCampaign = (campaign) => {
    const newCampaign = {
      ...campaign,
      campaignId: campaigns.length + 1,
      status: 'draft',
      createdAt: new Date().toISOString(),
      influencers: selectedInfluencers,
      metrics: {
        reach: 0,
        engagement: 0,
        clicks: 0,
        conversions: 0
      }
    }
    setCampaigns([...campaigns, newCampaign])
    setSelectedInfluencers([])
    return newCampaign
  }

  const updateCampaign = (campaignId, updates) => {
    setCampaigns(campaigns.map(campaign => 
      campaign.campaignId === campaignId 
        ? { ...campaign, ...updates }
        : campaign
    ))
  }

  const toggleInfluencerSelection = (influencer) => {
    setSelectedInfluencers(prev => {
      const isSelected = prev.find(inf => inf.influencerId === influencer.influencerId)
      if (isSelected) {
        return prev.filter(inf => inf.influencerId !== influencer.influencerId)
      } else {
        return [...prev, influencer]
      }
    })
  }

  const value = {
    user,
    influencers,
    campaigns,
    selectedInfluencers,
    addCampaign,
    updateCampaign,
    toggleInfluencerSelection,
    setSelectedInfluencers
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}