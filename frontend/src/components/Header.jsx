import React, { useState } from 'react'
import { Menu, Bell, User, Shield, Wifi, WifiOff, Search, Heart, LogOut } from 'lucide-react'
import { useHealth } from '../context/HealthContext'
import { useAuth } from '../context/AuthContext'

function Header({ onMenuClick }) {
  const { systemStatus, notifications } = useHealth()
  const { user, logout } = useAuth()
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <header className="health-header sticky top-0 z-40">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Mobile menu button */}
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-xl text-medical-600 hover:text-medical-700 hover:bg-medical-50 focus:outline-none focus:ring-4 focus:ring-medical-300 transition-all duration-300"
        >
          <Menu className="h-6 w-6" />
        </button>
        
        {/* Logo and title */}
        <div className="flex items-center space-x-4">
          <div className="hidden lg:hidden items-center space-x-3">
            <div className="p-2 bg-gradient-to-br from-medical-500 to-medical-600 rounded-xl shadow-medical">
              <Heart className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold font-display text-medical-800">HealthVault</h1>
              <p className="text-xs text-medical-600 font-medium">Secure Health Records</p>
            </div>
          </div>
          
          {/* Search bar */}
          <div className="hidden md:flex items-center relative">
            <Search className="absolute left-3 h-4 w-4 text-medical-400" />
            <input
              type="text"
              placeholder="Search patients, records..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 w-80 bg-white/80 backdrop-blur-sm border border-medical-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-medical-300 focus:border-medical-500 transition-all duration-300"
            />
          </div>
        </div>
        
        {/* Right side actions */}
        <div className="flex items-center space-x-3">
          {/* System status indicator */}
          <div className="hidden lg:flex items-center space-x-2 px-3 py-2 bg-white/80 backdrop-blur-sm rounded-xl border border-medical-200">
            {systemStatus.isOnline ? (
              <Wifi className="h-4 w-4 text-health-500" />
            ) : (
              <WifiOff className="h-4 w-4 text-emergency-500" />
            )}
            <span className="text-xs font-medium text-neutral-600">
              {systemStatus.isOnline ? 'Online' : 'Offline'}
            </span>
          </div>
          
          {/* Security indicator */}
          <div className="hidden lg:flex items-center space-x-2 px-3 py-2 bg-white/80 backdrop-blur-sm rounded-xl border border-medical-200">
            <Shield className="h-4 w-4 text-health-500" />
            <span className="text-xs font-medium text-neutral-600 capitalize">
              {systemStatus.securityLevel}
            </span>
          </div>
          
          {/* Notifications */}
          <button 
            className="relative p-2 rounded-xl text-medical-600 hover:text-medical-700 hover:bg-medical-50 focus:outline-none focus:ring-4 focus:ring-medical-300 transition-all duration-300"
            onClick={() => {
              alert('🔔 Notifications\n\nRecent notifications:\n• New lab results available for John Smith\n• Prescription expiring for Emily Davis\n• Appointment reminder: Michael Johnson at 3:00 PM\n• System backup completed successfully')
            }}
          >
            <Bell className="h-5 w-5" />
            {notifications.length > 0 && (
              <span className="absolute -top-1 -right-1 h-5 w-5 bg-emergency-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                {notifications.length}
              </span>
            )}
          </button>
          
          {/* User profile */}
          <div className="flex items-center space-x-3 px-3 py-2 bg-white/80 backdrop-blur-sm rounded-xl border border-medical-200">
            <div className="h-8 w-8 bg-gradient-to-br from-medical-500 to-medical-600 rounded-full flex items-center justify-center">
              <User className="h-4 w-4 text-white" />
            </div>
            <div className="hidden lg:block">
              <p className="text-sm font-semibold text-neutral-800">{user?.name || 'User'}</p>
              <p className="text-xs text-medical-600 capitalize">{user?.role || 'Role'} • {user?.department || 'Department'}</p>
            </div>
            <button
              onClick={logout}
              className="p-2 rounded-lg text-neutral-600 hover:text-emergency-600 hover:bg-emergency-50 transition-colors"
              title="Logout"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
