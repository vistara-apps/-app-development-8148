import React, { useState } from 'react'
import { Calendar, DollarSign, Target, Users, Check } from 'lucide-react'
import Card from '../components/Card'
import Button from '../components/Button'
import InfluencerCard from '../components/InfluencerCard'
import { useApp } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'

const CampaignCreation = () => {
  const { selectedInfluencers, addCampaign, setSelectedInfluencers } = useApp()
  const navigate = useNavigate()
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    startDate: '',
    endDate: '',
    budget: '',
    objectives: [],
    deliverables: ''
  })

  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const objectives = [
    'Brand Awareness',
    'Lead Generation',
    'Sales Conversion',
    'App Downloads',
    'Social Media Growth',
    'Content Creation'
  ]

  const campaignTemplates = [
    {
      title: 'Product Launch',
      description: 'Launch a new product with authentic reviews and unboxing content',
      objectives: ['Brand Awareness', 'Sales Conversion'],
      deliverables: '1 Instagram post, 3 Stories, 1 Reel'
    },
    {
      title: 'Brand Awareness',
      description: 'Increase brand visibility and reach new audiences',
      objectives: ['Brand Awareness', 'Social Media Growth'],
      deliverables: '2 Instagram posts, 5 Stories'
    },
    {
      title: 'Seasonal Campaign',
      description: 'Promote seasonal offers and drive sales',
      objectives: ['Sales Conversion', 'Lead Generation'],
      deliverables: '1 Instagram post, 2 Stories, 1 TikTok video'
    }
  ]

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleObjectiveToggle = (objective) => {
    setFormData(prev => ({
      ...prev,
      objectives: prev.objectives.includes(objective)
        ? prev.objectives.filter(obj => obj !== objective)
        : [...prev.objectives, objective]
    }))
  }

  const handleTemplateSelect = (template) => {
    setFormData(prev => ({
      ...prev,
      title: template.title,
      description: template.description,
      objectives: template.objectives,
      deliverables: template.deliverables
    }))
  }

  const handleSubmit = async () => {
    if (!formData.title || !formData.description || !formData.startDate || !formData.endDate || !formData.budget) {
      alert('Please fill in all required fields')
      return
    }

    if (selectedInfluencers.length === 0) {
      alert('Please select at least one influencer')
      return
    }

    setIsSubmitting(true)
    
    try {
      const campaign = addCampaign({
        ...formData,
        budget: parseInt(formData.budget)
      })
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      navigate('/')
    } catch (error) {
      console.error('Error creating campaign:', error)
      alert('Failed to create campaign. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const steps = [
    { number: 1, title: 'Campaign Details', icon: Target },
    { number: 2, title: 'Select Influencers', icon: Users },
    { number: 3, title: 'Review & Launch', icon: Check }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text">Create Campaign</h1>
        <p className="text-gray-600">Set up your influencer marketing campaign in minutes</p>
      </div>

      {/* Progress Steps */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => {
            const Icon = step.icon
            const isActive = step.number === currentStep
            const isCompleted = step.number < currentStep
            
            return (
              <div key={step.number} className="flex items-center">
                <div 
                  className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                    isActive 
                      ? 'border-primary bg-primary text-white' 
                      : isCompleted
                      ? 'border-green-500 bg-green-500 text-white'
                      : 'border-gray-300 text-gray-400'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="ml-3">
                  <p className={`text-sm font-medium ${isActive ? 'text-primary' : isCompleted ? 'text-green-600' : 'text-gray-500'}`}>
                    Step {step.number}
                  </p>
                  <p className={`text-xs ${isActive ? 'text-text' : 'text-gray-500'}`}>
                    {step.title}
                  </p>
                </div>
                {index < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-4 ${isCompleted ? 'bg-green-500' : 'bg-gray-300'}`} />
                )}
              </div>
            )
          })}
        </div>
      </Card>

      {/* Step Content */}
      {currentStep === 1 && (
        <div className="space-y-6">
          {/* Campaign Templates */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Quick Start Templates</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {campaignTemplates.map((template, index) => (
                <div
                  key={index}
                  onClick={() => handleTemplateSelect(template)}
                  className="p-4 border border-gray-200 rounded-lg cursor-pointer hover:border-primary hover:bg-blue-50 transition-colors"
                >
                  <h3 className="font-medium text-text mb-2">{template.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">{template.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {template.objectives.map(obj => (
                      <span key={obj} className="px-2 py-1 bg-gray-100 text-xs rounded-full">
                        {obj}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Campaign Form */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Campaign Details</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Campaign Title *
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  placeholder="e.g., Summer Fashion Collection Launch"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Describe your campaign goals and key messages..."
                  rows={4}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Date *
                  </label>
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => handleInputChange('startDate', e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    End Date *
                  </label>
                  <input
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => handleInputChange('endDate', e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Budget *
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="number"
                    value={formData.budget}
                    onChange={(e) => handleInputChange('budget', e.target.value)}
                    placeholder="5000"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Campaign Objectives
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {objectives.map(objective => (
                    <label
                      key={objective}
                      className="flex items-center space-x-2 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={formData.objectives.includes(objective)}
                        onChange={() => handleObjectiveToggle(objective)}
                        className="rounded border-gray-300 text-primary focus:ring-primary"
                      />
                      <span className="text-sm">{objective}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Deliverables
                </label>
                <textarea
                  value={formData.deliverables}
                  onChange={(e) => handleInputChange('deliverables', e.target.value)}
                  placeholder="e.g., 1 Instagram post, 3 Stories, 1 Reel with product showcase"
                  rows={3}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>
          </Card>

          <div className="flex justify-end">
            <Button
              onClick={() => setCurrentStep(2)}
              disabled={!formData.title || !formData.description}
            >
              Continue to Influencer Selection
            </Button>
          </div>
        </div>
      )}

      {currentStep === 2 && (
        <div className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Selected Influencers</h2>
              <Button
                variant="outline"
                onClick={() => navigate('/marketplace')}
              >
                Browse More Influencers
              </Button>
            </div>

            {selectedInfluencers.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {selectedInfluencers.map(influencer => (
                  <InfluencerCard
                    key={influencer.influencerId}
                    influencer={influencer}
                    variant="detailed"
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-text mb-2">No influencers selected</h3>
                <p className="text-gray-600 mb-4">Browse our marketplace to find the perfect influencers for your campaign</p>
                <Button
                  onClick={() => navigate('/marketplace')}
                >
                  Browse Influencers
                </Button>
              </div>
            )}
          </Card>

          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={() => setCurrentStep(1)}
            >
              Back to Details
            </Button>
            <Button
              onClick={() => setCurrentStep(3)}
              disabled={selectedInfluencers.length === 0}
            >
              Review Campaign
            </Button>
          </div>
        </div>
      )}

      {currentStep === 3 && (
        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Campaign Review</h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="font-medium text-text mb-2">Campaign Details</h3>
                <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                  <p><span className="font-medium">Title:</span> {formData.title}</p>
                  <p><span className="font-medium">Description:</span> {formData.description}</p>
                  <p><span className="font-medium">Duration:</span> {formData.startDate} to {formData.endDate}</p>
                  <p><span className="font-medium">Budget:</span> ${parseInt(formData.budget || 0).toLocaleString()}</p>
                  {formData.objectives.length > 0 && (
                    <div>
                      <span className="font-medium">Objectives:</span>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {formData.objectives.map(obj => (
                          <span key={obj} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                            {obj}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  {formData.deliverables && (
                    <p><span className="font-medium">Deliverables:</span> {formData.deliverables}</p>
                  )}
                </div>
              </div>

              <div>
                <h3 className="font-medium text-text mb-2">Selected Influencers ({selectedInfluencers.length})</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedInfluencers.map(influencer => (
                    <div key={influencer.influencerId} className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <img
                          src={influencer.avatar}
                          alt={influencer.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div>
                          <p className="font-medium">{influencer.name}</p>
                          <p className="text-sm text-gray-600">{influencer.niche}</p>
                          <p className="text-xs text-gray-500">
                            {influencer.audienceSize.toLocaleString()} followers • {influencer.engagementRate}% engagement
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={() => setCurrentStep(2)}
            >
              Back to Influencers
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="flex items-center space-x-2"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Creating Campaign...</span>
                </>
              ) : (
                <>
                  <Check className="h-4 w-4" />
                  <span>Launch Campaign</span>
                </>
              )}
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

export default CampaignCreation