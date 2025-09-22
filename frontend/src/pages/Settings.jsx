import React, { useState } from 'react'
import { Settings as SettingsIcon, Save, Bell, Shield, Database, User, Heart, Lock, Eye, EyeOff } from 'lucide-react'
import { useHealth } from '../context/HealthContext'

function Settings() {
  const { currentUser } = useHealth()
  const [notifications, setNotifications] = useState({
    email: true,
    sms: false,
    push: true,
    criticalAlerts: true,
  })

  const [security, setSecurity] = useState({
    twoFactor: true,
    sessionTimeout: true,
    auditLog: true,
    dataEncryption: true,
  })

  const [privacy, setPrivacy] = useState({
    dataRetention: '7',
    anonymizeData: false,
    shareAnalytics: true,
  })

  const [showPassword, setShowPassword] = useState(false)

  const handleNotificationChange = (key) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  const handleSecurityChange = (key) => {
    setSecurity(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  const handlePrivacyChange = (key, value) => {
    setPrivacy(prev => ({
      ...prev,
      [key]: value
    }))
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold font-display text-medical-800">Settings</h1>
        <p className="mt-2 text-medical-600">
          Configure your HealthVault system settings and preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* User Profile */}
        <div className="card card-medical">
          <div className="flex items-center mb-6">
            <User className="h-6 w-6 text-medical-600 mr-3" />
            <h2 className="text-xl font-bold text-medical-800">User Profile</h2>
          </div>
          
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <div className="h-16 w-16 bg-gradient-to-br from-medical-500 to-medical-600 rounded-full flex items-center justify-center">
                <User className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-neutral-800">{currentUser.name}</h3>
                <p className="text-medical-600">{currentUser.department}</p>
                <p className="text-sm text-neutral-500">Doctor ID: {currentUser.id}</p>
              </div>
            </div>
            
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                defaultValue={currentUser.name}
                className="input input-medical"
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Department</label>
              <input
                type="text"
                defaultValue={currentUser.department}
                className="input input-medical"
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                defaultValue="sarah.johnson@healthvault.com"
                className="input input-medical"
              />
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div className="card card-emergency">
          <div className="flex items-center mb-6">
            <Shield className="h-6 w-6 text-emergency-600 mr-3" />
            <h2 className="text-xl font-bold text-medical-800">Security & Privacy</h2>
          </div>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-neutral-800">Two-Factor Authentication</h3>
                <p className="text-sm text-neutral-600">Require 2FA for all logins</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={security.twoFactor}
                  onChange={() => handleSecurityChange('twoFactor')}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-emergency-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emergency-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-neutral-800">Session Timeout</h3>
                <p className="text-sm text-neutral-600">Auto-logout after inactivity</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={security.sessionTimeout}
                  onChange={() => handleSecurityChange('sessionTimeout')}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-emergency-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emergency-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-neutral-800">Audit Logging</h3>
                <p className="text-sm text-neutral-600">Log all system activities</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={security.auditLog}
                  onChange={() => handleSecurityChange('auditLog')}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-emergency-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emergency-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-neutral-800">Data Encryption</h3>
                <p className="text-sm text-neutral-600">Encrypt all patient data</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={security.dataEncryption}
                  onChange={() => handleSecurityChange('dataEncryption')}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-emergency-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emergency-600"></div>
              </label>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="card card-health">
          <div className="flex items-center mb-6">
            <Bell className="h-6 w-6 text-health-600 mr-3" />
            <h2 className="text-xl font-bold text-medical-800">Notifications</h2>
          </div>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-neutral-800">Email Notifications</h3>
                <p className="text-sm text-neutral-600">Receive email alerts for patient updates</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifications.email}
                  onChange={() => handleNotificationChange('email')}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-health-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-health-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-neutral-800">SMS Alerts</h3>
                <p className="text-sm text-neutral-600">Critical alerts via SMS</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifications.sms}
                  onChange={() => handleNotificationChange('sms')}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-health-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-health-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-neutral-800">Push Notifications</h3>
                <p className="text-sm text-neutral-600">Browser push notifications</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifications.push}
                  onChange={() => handleNotificationChange('push')}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-health-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-health-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-neutral-800">Critical Alerts</h3>
                <p className="text-sm text-neutral-600">Emergency patient alerts</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifications.criticalAlerts}
                  onChange={() => handleNotificationChange('criticalAlerts')}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-health-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-health-600"></div>
              </label>
            </div>
          </div>
        </div>

        {/* Data Management */}
        <div className="card card-medical">
          <div className="flex items-center mb-6">
            <Database className="h-6 w-6 text-medical-600 mr-3" />
            <h2 className="text-xl font-bold text-medical-800">Data Management</h2>
          </div>
          
          <div className="space-y-6">
            <div className="form-group">
              <label className="form-label">Data Retention Period</label>
              <select
                value={privacy.dataRetention}
                onChange={(e) => handlePrivacyChange('dataRetention', e.target.value)}
                className="input input-medical"
              >
                <option value="1">1 Year</option>
                <option value="3">3 Years</option>
                <option value="7">7 Years</option>
                <option value="10">10 Years</option>
                <option value="permanent">Permanent</option>
              </select>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-neutral-800">Anonymize Data</h3>
                <p className="text-sm text-neutral-600">Remove personal identifiers</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={privacy.anonymizeData}
                  onChange={() => handlePrivacyChange('anonymizeData', !privacy.anonymizeData)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-medical-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-medical-600"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-neutral-800">Share Analytics</h3>
                <p className="text-sm text-neutral-600">Help improve the system</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={privacy.shareAnalytics}
                  onChange={() => handlePrivacyChange('shareAnalytics', !privacy.shareAnalytics)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-neutral-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-medical-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-medical-600"></div>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Password Change */}
      <div className="card card-emergency">
        <div className="flex items-center mb-6">
          <Lock className="h-6 w-6 text-emergency-600 mr-3" />
          <h2 className="text-xl font-bold text-medical-800">Change Password</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="form-group">
            <label className="form-label">Current Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                className="input input-medical pr-10"
                placeholder="Enter current password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>
          
          <div className="form-group">
            <label className="form-label">New Password</label>
            <input
              type="password"
              className="input input-medical"
              placeholder="Enter new password"
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Confirm Password</label>
            <input
              type="password"
              className="input input-medical"
              placeholder="Confirm new password"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end space-x-4">
        <button 
          className="btn btn-secondary"
          onClick={() => {
            alert('❌ Cancel Changes\n\nAll unsaved changes will be discarded.\n\nSettings will revert to their previous values.')
          }}
        >
          Cancel
        </button>
        <button 
          className="btn btn-medical"
          onClick={() => {
            alert('💾 Settings Saved Successfully!\n\nYour settings have been updated:\n\n✅ Profile information\n✅ Security preferences\n✅ Notification settings\n✅ Data management options\n\nChanges will take effect immediately.')
          }}
        >
          <Save className="h-4 w-4 mr-2" />
          Save Settings
        </button>
      </div>
    </div>
  )
}

export default Settings
