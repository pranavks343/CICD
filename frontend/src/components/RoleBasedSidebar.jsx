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
  TrendingUp,
  UserCheck,
  Clock,
  AlertTriangle,
  Monitor,
  UserCog,
  FileSearch,
  Thermometer,
  Syringe
} from 'lucide-react'
import { useHealth } from '../context/HealthContext'
import { useAuth } from '../context/AuthContext'

function RoleBasedSidebar({ isOpen, onClose }) {
  const location = useLocation()
  const { systemStatus } = useHealth()
  const { user, hasRole, hasPermission } = useAuth()

  // Role-based navigation configurations
  const getDoctorNavigation = () => [
    { name: 'Home', href: '/home', icon: Home, color: 'text-medical-600' },
    { name: 'Dashboard', href: '/dashboard', icon: BarChart3, color: 'text-medical-600' },
    { name: 'Patient Records', href: '/patients', icon: Users, color: 'text-health-600' },
    { name: 'All Users', href: '/all-users', icon: UserCog, color: 'text-health-600' },
    { name: 'Prescriptions', href: '/prescriptions', icon: Pill, color: 'text-warning-600' },
    { name: 'Lab Reports', href: '/lab-reports', icon: FileText, color: 'text-medical-600' },
    { name: 'Appointments', href: '/appointments', icon: Calendar, color: 'text-health-600' },
    { name: 'Medical Records', href: '/medical-records', icon: FileSearch, color: 'text-medical-600' },
    { name: 'Settings', href: '/settings', icon: Settings, color: 'text-neutral-600' },
  ]

  const getNurseNavigation = () => [
    { name: 'Home', href: '/home', icon: Home, color: 'text-medical-600' },
    { name: 'Patient Care', href: '/patient-care', icon: UserCheck, color: 'text-health-600' },
    { name: 'Vitals & Monitoring', href: '/vitals', icon: Thermometer, color: 'text-warning-600' },
    { name: 'Medication Admin', href: '/medication-admin', icon: Syringe, color: 'text-medical-600' },
    { name: 'Appointments', href: '/appointments', icon: Calendar, color: 'text-health-600' },
    { name: 'Patient Records', href: '/patients', icon: Users, color: 'text-health-600' },
    { name: 'All Users', href: '/all-users', icon: UserCog, color: 'text-health-600' },
    { name: 'Shift Reports', href: '/shift-reports', icon: ClipboardList, color: 'text-medical-600' },
    { name: 'Settings', href: '/settings', icon: Settings, color: 'text-neutral-600' },
  ]

  const getAdminNavigation = () => [
    { name: 'Home', href: '/home', icon: Home, color: 'text-medical-600' },
    { name: 'System Dashboard', href: '/admin-dashboard', icon: Monitor, color: 'text-medical-600' },
    { name: 'User Management', href: '/user-management', icon: UserCog, color: 'text-health-600' },
    { name: 'System Analytics', href: '/analytics', icon: TrendingUp, color: 'text-warning-600' },
    { name: 'Database Management', href: '/database', icon: Database, color: 'text-medical-600' },
    { name: 'Security Center', href: '/security', icon: Shield, color: 'text-emergency-600' },
    { name: 'System Logs', href: '/logs', icon: Activity, color: 'text-neutral-600' },
    { name: 'Settings', href: '/settings', icon: Settings, color: 'text-neutral-600' },
  ]

  // Get navigation based on user role
  const getNavigation = () => {
    if (hasRole('doctor')) return getDoctorNavigation()
    if (hasRole('nurse')) return getNurseNavigation()
    if (hasRole('admin')) return getAdminNavigation()
    return getDoctorNavigation() // Default fallback
  }

  const navigation = getNavigation()
  const isActive = (path) => location.pathname === path

  // Role-specific quick stats
  const getDoctorStats = () => [
    {
      label: 'My Patients',
      value: 24,
      icon: Users,
      color: 'success',
    },
    {
      label: 'Today\'s Appointments',
      value: 8,
      icon: Calendar,
      color: 'primary',
    },
    {
      label: 'Pending Prescriptions',
      value: 3,
      icon: Pill,
      color: 'warning',
    },
  ]

  const getNurseStats = () => [
    {
      label: 'Assigned Patients',
      value: 12,
      icon: UserCheck,
      color: 'success',
    },
    {
      label: 'Vitals Due',
      value: 5,
      icon: Thermometer,
      color: 'warning',
    },
    {
      label: 'Medications Due',
      value: 7,
      icon: Syringe,
      color: 'primary',
    },
  ]

  const getAdminStats = () => [
    {
      label: 'Total Users',
      value: 156,
      icon: UserCog,
      color: 'success',
    },
    {
      label: 'System Alerts',
      value: 2,
      icon: AlertTriangle,
      color: 'warning',
    },
    {
      label: 'Active Sessions',
      value: 43,
      icon: Monitor,
      color: 'primary',
    },
  ]

  const getQuickStats = () => {
    if (hasRole('doctor')) return getDoctorStats()
    if (hasRole('nurse')) return getNurseStats()
    if (hasRole('admin')) return getAdminStats()
    return getDoctorStats() // Default fallback
  }

  const quickStats = getQuickStats()

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" 
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div
        className={`
          fixed inset-y-0 left-0 z-50 w-48 sm:w-56 health-sidebar transform transition-transform duration-300 ease-in-out flex flex-col
          lg:static lg:inset-0 lg:translate-x-0 lg:w-56 xl:w-60
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Logo section */}
        <div className="flex items-center justify-between h-20 px-5 border-b border-white/30">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-br from-medical-500 to-medical-600 rounded-xl shadow-medical">
              <Heart className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold font-display text-medical-800">HealthVault</h2>
              <p className="text-xs text-medical-600 font-medium capitalize">{user?.role || 'User'}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-medical-600 hover:text-medical-700 hover:bg-medical-50 lg:hidden transition-all duration-300"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-8">
          <nav>
            <div className="space-y-2">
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
                    onClick={() => onClose()}
                  >
                    <Icon className={`h-5 w-5 ${item.color} transition-colors`} />
                    <span className="font-medium">{item.name}</span>
                  </Link>
                )
              })}
            </div>
          </nav>

          {/* Quick stats */}
          <section>
            <h3 className="text-xs font-bold text-medical-700 uppercase tracking-wider mb-3">
              Quick Stats
            </h3>
            <div className="space-y-3">
              {quickStats.map((stat) => {
                const Icon = stat.icon
                return (
                  <div
                    key={stat.label}
                    className="flex items-center justify-between rounded-xl border border-health-200 bg-gradient-to-r from-health-50 to-health-100 px-3 py-3"
                  >
                    <div className="flex items-center space-x-3">
                      <Icon className="h-4 w-4 text-health-600" />
                      <span className="text-sm font-medium text-health-800">{stat.label}</span>
                    </div>
                    <span className="text-lg font-bold text-health-700">{stat.value}</span>
                  </div>
                )
              })}
            </div>
          </section>

          {/* System status */}
          <section className="rounded-xl border border-medical-200 bg-gradient-to-r from-medical-50 to-medical-100 p-3">
            <div className="mb-2 flex items-center space-x-2">
              <Shield className="h-4 w-4 text-medical-600" />
              <span className="text-xs font-bold uppercase tracking-wider text-medical-700">System Status</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="h-2 w-2 animate-pulse rounded-full bg-health-500"></div>
              <span className="text-xs text-medical-600">All Systems Online</span>
            </div>
          </section>
        </div>
      </div>
    </>
  )
}

export default RoleBasedSidebar
