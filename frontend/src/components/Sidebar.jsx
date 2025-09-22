import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  Home, 
  BarChart3,
  Users, 
  Pill, 
  FileText, 
  Calendar,
  Settings, 
  X,
  Activity,
  Database,
  Shield,
  Heart,
  Stethoscope,
  ClipboardList,
  TrendingUp
} from 'lucide-react'
import { useHealth } from '../context/HealthContext'

function Sidebar({ isOpen, onClose }) {
  const location = useLocation()
  const { systemStatus } = useHealth()
  
  const navigation = [
    { name: 'Home', href: '/home', icon: Home, color: 'text-medical-600' },
    { name: 'Dashboard', href: '/dashboard', icon: BarChart3, color: 'text-medical-600' },
    { name: 'Patient Records', href: '/patients', icon: Users, color: 'text-health-600' },
    { name: 'Prescriptions', href: '/prescriptions', icon: Pill, color: 'text-warning-600' },
    { name: 'Lab Reports', href: '/lab-reports', icon: FileText, color: 'text-medical-600' },
    { name: 'Appointments', href: '/appointments', icon: Calendar, color: 'text-health-600' },
    { name: 'Settings', href: '/settings', icon: Settings, color: 'text-neutral-600' },
  ]
  
  const isActive = (path) => location.pathname === path

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-44 health-sidebar transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Logo section */}
        <div className="flex items-center justify-between h-20 px-4 border-b border-white/20">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-br from-medical-500 to-medical-600 rounded-xl shadow-medical">
              <Heart className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold font-display text-medical-800">HealthVault</h2>
              <p className="text-xs text-medical-600 font-medium">Health Records</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-medical-600 hover:text-medical-700 hover:bg-medical-50 lg:hidden transition-all duration-300"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        
        <nav className="mt-6 px-3">
          <div className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`
                    nav-item group
                    ${isActive(item.href)
                      ? 'nav-item-active'
                      : 'nav-item-inactive'
                    }
                  `}
                  onClick={onClose}
                >
                  <Icon className={`mr-3 h-5 w-5 flex-shrink-0 ${isActive(item.href) ? 'text-white' : item.color}`} />
                  <span className="font-medium">{item.name}</span>
                </Link>
              )
            })}
          </div>
          
          {/* Quick stats */}
          <div className="mt-8">
            <h3 className="px-3 text-xs font-bold text-medical-700 uppercase tracking-wider mb-4">
              Quick Stats
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between px-3 py-3 bg-gradient-to-r from-health-50 to-health-100 rounded-xl border border-health-200">
                <div className="flex items-center space-x-3">
                  <Stethoscope className="h-4 w-4 text-health-600" />
                  <span className="text-sm font-medium text-health-800">Active Patients</span>
                </div>
                <span className="text-lg font-bold text-health-700">24</span>
              </div>
              
              <div className="flex items-center justify-between px-3 py-3 bg-gradient-to-r from-medical-50 to-medical-100 rounded-xl border border-medical-200">
                <div className="flex items-center space-x-3">
                  <ClipboardList className="h-4 w-4 text-medical-600" />
                  <span className="text-sm font-medium text-medical-800">Today's Appointments</span>
                </div>
                <span className="text-lg font-bold text-medical-700">8</span>
              </div>
              
              <div className="flex items-center justify-between px-3 py-3 bg-gradient-to-r from-warning-50 to-warning-100 rounded-xl border border-warning-200">
                <div className="flex items-center space-x-3">
                  <TrendingUp className="h-4 w-4 text-warning-600" />
                  <span className="text-sm font-medium text-warning-800">Pending Reports</span>
                </div>
                <span className="text-lg font-bold text-warning-700">3</span>
              </div>
            </div>
          </div>
          
          {/* System status */}
          <div className="mt-8">
            <h3 className="px-4 text-xs font-bold text-medical-700 uppercase tracking-wider mb-4">
              System Status
            </h3>
            <div className="space-y-2">
              <div className="flex items-center px-4 py-2 text-sm">
                <Activity className={`mr-3 h-4 w-4 ${systemStatus.isOnline ? 'text-health-500' : 'text-emergency-500'}`} />
                <span className="text-neutral-700">
                  {systemStatus.isOnline ? 'All Systems Operational' : 'System Offline'}
                </span>
              </div>
              <div className="flex items-center px-4 py-2 text-sm">
                <Database className="mr-3 h-4 w-4 text-medical-500" />
                <span className="text-neutral-700">Database Connected</span>
              </div>
              <div className="flex items-center px-4 py-2 text-sm">
                <Shield className="mr-3 h-4 w-4 text-health-500" />
                <span className="text-neutral-700">Security Active</span>
              </div>
            </div>
          </div>
        </nav>
      </div>
    </>
  )
}

export default Sidebar
