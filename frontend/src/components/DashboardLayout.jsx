import React from 'react'
import { useAuth } from '../context/AuthContext'
import { useRealtime } from '../context/RealtimeContext'
import RealtimeStatusIndicator from './RealtimeStatusIndicator'
import { LogOut, User, Settings, Bell } from 'lucide-react'

/**
 * Common layout wrapper for all dashboards
 * Provides consistent header, navigation, and real-time status
 */
function DashboardLayout({ children, title, subtitle, icon: Icon }) {
  const { user, logout } = useAuth()
  const { alerts, unreadCount } = useRealtime()

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to log out?')) {
      logout()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Left side - Dashboard info */}
            <div className="flex items-center space-x-3">
              {Icon && (
                <div className="p-2 bg-gradient-to-br from-medical-500 to-medical-600 rounded-lg shadow-medical">
                  <Icon className="h-6 w-6 text-white" />
                </div>
              )}
              <div>
                <h1 className="text-xl font-bold text-medical-800">{title}</h1>
                {subtitle && (
                  <p className="text-sm text-medical-600">{subtitle}</p>
                )}
              </div>
            </div>

            {/* Right side - User info and controls */}
            <div className="flex items-center space-x-4">
              {/* Real-time status */}
              <RealtimeStatusIndicator />

              {/* Notifications */}
              <div className="relative">
                <button className="p-2 text-slate-600 hover:text-medical-600 transition-colors">
                  <Bell className="h-5 w-5" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                      {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                  )}
                </button>
              </div>

              {/* User menu */}
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-2">
                  <div className="p-1 bg-medical-100 rounded-full">
                    <User className="h-4 w-4 text-medical-600" />
                  </div>
                  <div className="text-sm">
                    <p className="font-medium text-slate-800">{user?.name || 'User'}</p>
                    <p className="text-xs text-slate-500 capitalize">{user?.role || 'Role'}</p>
                  </div>
                </div>

                {/* Settings */}
                <button className="p-2 text-slate-600 hover:text-medical-600 transition-colors">
                  <Settings className="h-4 w-4" />
                </button>

                {/* Logout */}
                <button 
                  onClick={handleLogout}
                  className="p-2 text-slate-600 hover:text-red-600 transition-colors"
                  title="Logout"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center text-sm text-slate-500">
            <div>
              <p>&copy; 2024 Healthcare Management System. All rights reserved.</p>
            </div>
            <div className="flex space-x-4">
              <span>HIPAA Compliant</span>
              <span>•</span>
              <span>SOC 2 Certified</span>
              <span>•</span>
              <span>Version 1.0</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default DashboardLayout
