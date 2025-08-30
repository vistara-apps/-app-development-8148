import React from 'react'
import { Bell, Settings, User } from 'lucide-react'
import { useApp } from '../context/AppContext'

const Header = () => {
  const { user } = useApp()

  return (
    <header className="bg-surface shadow-sm border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-text">
              Welcome back!
            </h2>
            <p className="text-gray-600">
              Manage your influencer campaigns
            </p>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-600 hover:text-text hover:bg-gray-100 rounded-lg transition-colors">
              <Bell className="h-5 w-5" />
            </button>
            <button className="p-2 text-gray-600 hover:text-text hover:bg-gray-100 rounded-lg transition-colors">
              <Settings className="h-5 w-5" />
            </button>
            <div className="flex items-center space-x-3 bg-white p-2 rounded-lg border">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <User className="h-4 w-4 text-white" />
              </div>
              <div className="text-sm">
                <p className="font-medium text-text">{user.email}</p>
                <p className="text-gray-500">{user.subscriptionPlan} Plan</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header