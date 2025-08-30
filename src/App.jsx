import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import InfluencerMarketplace from './pages/InfluencerMarketplace'
import CampaignCreation from './pages/CampaignCreation'
import Analytics from './pages/Analytics'
import { AppProvider } from './context/AppContext'

function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-bg">
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="marketplace" element={<InfluencerMarketplace />} />
            <Route path="create-campaign" element={<CampaignCreation />} />
            <Route path="analytics" element={<Analytics />} />
          </Route>
        </Routes>
      </div>
    </AppProvider>
  )
}

export default App