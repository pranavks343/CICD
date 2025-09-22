import React, { useState, useEffect } from 'react'
import { 
  Monitor, 
  UserCog, 
  TrendingUp, 
  Database, 
  Shield,
  Activity,
  AlertTriangle,
  CheckCircle,
  Users,
  Server,
  BarChart3,
  Settings,
  Plus,
  HardDrive,
  Wifi,
  Clock,
  Calendar,
  Bed
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useHealth } from '../context/HealthContext'
import { useRealtimeSystemStats, useRealtimeActivities, useRealtimeConnection } from '../hooks/useRealtimeData'

function AdminDashboard() {
  const { user } = useAuth()
  const { loading } = useHealth()
  const { stats: realtimeStats, isConnected: statsConnected } = useRealtimeSystemStats()
  const { activities: liveActivities, isConnected: activitiesConnected } = useRealtimeActivities({ limit: 4 })
  const { isConnected, connectionQuality, reconnect } = useRealtimeConnection()
  
  // State for blending static and real-time data
  const [displayStats, setDisplayStats] = useState(null)
  const [displayActivities, setDisplayActivities] = useState([])

  // Update display data when real-time data changes
  useEffect(() => {
    if (statsConnected && realtimeStats) {
      setDisplayStats([
        {
          name: 'Total Users',
          value: realtimeStats.totalUsers || 156,
          icon: UserCog,
          color: 'text-health-600',
          bgColor: 'from-health-50 to-health-100',
          borderColor: 'border-health-200',
          change: '+12 this month',
        },
        {
          name: 'System Uptime',
          value: realtimeStats.systemUptime || '99.9%',
          icon: Monitor,
          color: 'text-medical-600',
          bgColor: 'from-medical-50 to-medical-100',
          borderColor: 'border-medical-200',
          change: '30 days',
        },
        {
          name: 'Active Sessions',
          value: realtimeStats.activeSessions || 43,
          icon: Activity,
          color: 'text-warning-600',
          bgColor: 'from-warning-50 to-warning-100',
          borderColor: 'border-warning-200',
          change: 'Currently online',
        },
        {
          name: 'System Alerts',
          value: realtimeStats.systemAlerts || 2,
          icon: AlertTriangle,
          color: 'text-emergency-600',
          bgColor: 'from-emergency-50 to-emergency-100',
          borderColor: 'border-emergency-200',
          change: 'Requires attention',
        },
      ])
    } else {
      // Fallback to static data
      setDisplayStats([
        {
          name: 'Total Users',
          value: 156,
          icon: UserCog,
          color: 'text-health-600',
          bgColor: 'from-health-50 to-health-100',
          borderColor: 'border-health-200',
          change: '+12 this month',
        },
        {
          name: 'System Uptime',
          value: '99.9%',
          icon: Monitor,
          color: 'text-medical-600',
          bgColor: 'from-medical-50 to-medical-100',
          borderColor: 'border-medical-200',
          change: '30 days',
        },
        {
          name: 'Active Sessions',
          value: 43,
          icon: Activity,
          color: 'text-warning-600',
          bgColor: 'from-warning-50 to-warning-100',
          borderColor: 'border-warning-200',
          change: 'Currently online',
        },
        {
          name: 'System Alerts',
          value: 2,
          icon: AlertTriangle,
          color: 'text-emergency-600',
          bgColor: 'from-emergency-50 to-emergency-100',
          borderColor: 'border-emergency-200',
          change: 'Requires attention',
        },
      ])
    }
  }, [statsConnected, realtimeStats])
  
  // Update activities display
  useEffect(() => {
    if (activitiesConnected && liveActivities.length > 0) {
      setDisplayActivities(liveActivities.map((activity, index) => ({
        id: activity.id || index + 1,
        type: activity.type || 'system_update',
        message: activity.message,
        time: activity.time || 'Just now',
        status: activity.status || 'info'
      })))
    } else {
      // Fallback to static data
      setDisplayActivities([
        {
          id: 1,
          type: 'user_login',
          message: 'Dr. Sarah Johnson logged in',
          time: '2 minutes ago',
          status: 'success'
        },
        {
          id: 2,
          type: 'system_alert',
          message: 'High CPU usage detected',
          time: '15 minutes ago',
          status: 'warning'
        },
        {
          id: 3,
          type: 'backup',
          message: 'Daily backup completed',
          time: '1 hour ago',
          status: 'success'
        },
        {
          id: 4,
          type: 'user_created',
          message: 'New nurse account created',
          time: '2 hours ago',
          status: 'info'
        }
      ])
    }
  }, [activitiesConnected, liveActivities])
  
  const systemStats = displayStats || []

  const systemComponents = [
    {
      name: 'Database Server',
      status: 'healthy',
      uptime: '99.9%',
      lastCheck: '2 min ago',
      icon: Database
    },
    {
      name: 'Web Server',
      status: 'healthy',
      uptime: '100%',
      lastCheck: '1 min ago',
      icon: Server
    },
    {
      name: 'Authentication Service',
      status: 'warning',
      uptime: '98.5%',
      lastCheck: '5 min ago',
      icon: Shield
    },
    {
      name: 'Backup System',
      status: 'healthy',
      uptime: '99.7%',
      lastCheck: '10 min ago',
      icon: HardDrive
    }
  ]

  const recentActivities = displayActivities

  const userStats = [
    {
      role: 'Doctors',
      count: 45,
      percentage: 28.8,
      color: 'text-medical-600',
      bgColor: 'bg-medical-100'
    },
    {
      role: 'Nurses',
      count: 89,
      percentage: 57.1,
      color: 'text-health-600',
      bgColor: 'bg-health-100'
    },
    {
      role: 'Admins',
      count: 22,
      percentage: 14.1,
      color: 'text-warning-600',
      bgColor: 'bg-warning-100'
    }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'healthy':
        return 'status-healthy'
      case 'warning':
        return 'status-warning'
      case 'error':
        return 'status-critical'
      default:
        return 'status-pending'
    }
  }

  const getActivityColor = (status) => {
    switch (status) {
      case 'success':
        return 'text-health-600'
      case 'warning':
        return 'text-warning-600'
      case 'error':
        return 'text-emergency-600'
      case 'info':
        return 'text-medical-600'
      default:
        return 'text-neutral-600'
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="loading-spinner h-12 w-12"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Header */}
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-medical-500 to-medical-600 rounded-2xl shadow-medical mb-6">
          <Monitor className="h-8 w-8 text-white" />
        </div>
        <h1 className="text-4xl font-bold font-display text-medical-800 mb-2">
          System Administrator Portal
        </h1>
        <p className="text-lg text-medical-600">
          Welcome back, {user?.name || 'Admin'} • System Operations & Management
        </p>
      </div>

      {/* System Stats */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {systemStats.map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.name} className={`card bg-gradient-to-br ${stat.bgColor} border ${stat.borderColor} hover:scale-105 transition-all duration-300`}>
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm font-semibold text-neutral-600 uppercase tracking-wide">
                    {stat.name}
                  </p>
                  <p className="text-3xl font-bold text-neutral-800 mt-2">
                    {stat.value}
                  </p>
                  <p className="text-sm text-health-600 font-medium mt-1">
                    {stat.change}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-white/80 shadow-sm">
                  <Icon className={`h-8 w-8 ${stat.color}`} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* System Health */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-medical-800 flex items-center">
                <Server className="h-6 w-6 mr-3 text-medical-600" />
                System Health
              </h2>
              <button className="btn btn-ghost">
                View Details
              </button>
            </div>
            
            <div className="space-y-4">
              {systemComponents.map((component) => {
                const Icon = component.icon
                return (
                  <div key={component.name} className="flex items-center space-x-4 p-4 bg-gradient-to-r from-medical-50/50 to-white rounded-xl border border-medical-100 hover:shadow-md transition-all duration-300">
                    <div className="flex-shrink-0">
                      <div className="p-2 bg-white rounded-lg shadow-sm">
                        <Icon className="h-5 w-5 text-medical-600" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-neutral-800">
                        {component.name}
                      </p>
                      <p className="text-sm text-neutral-600">
                        Uptime: {component.uptime} • Last check: {component.lastCheck}
                      </p>
                    </div>
                    <div className="flex-shrink-0">
                      <span className={`status-badge ${getStatusColor(component.status)}`}>
                        {component.status}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Recent Activities */}
        <div>
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-medical-800 flex items-center">
                <Activity className="h-6 w-6 mr-3 text-medical-600" />
                Recent Activities
              </h2>
              <div className="flex items-center space-x-2">
                <span className={`status-badge ${isConnected ? 'status-healthy' : 'status-critical'}`}>
                  {isConnected ? 'Live' : 'Offline'}
                </span>
                {!isConnected && (
                  <button 
                    onClick={reconnect}
                    className="text-xs text-medical-600 hover:text-medical-800 underline"
                  >
                    Reconnect
                  </button>
                )}
              </div>
            </div>
            
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="p-4 bg-gradient-to-r from-health-50/50 to-white rounded-xl border border-health-100 hover:shadow-md transition-all duration-300">
                  <p className="text-sm text-neutral-800 font-medium">
                    {activity.message}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-neutral-500">
                      {activity.time}
                    </span>
                    <span className={`text-xs font-medium ${getActivityColor(activity.status)}`}>
                      {activity.type.replace('_', ' ')}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* System Performance Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* User Distribution */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-medical-800 flex items-center">
              <Users className="h-6 w-6 mr-3 text-medical-600" />
              User Distribution
            </h2>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            {userStats.map((stat) => (
              <div key={stat.role} className="text-center">
                <div className={`w-16 h-16 ${stat.bgColor} rounded-full flex items-center justify-center mx-auto mb-3`}>
                  <span className={`text-xl font-bold ${stat.color}`}>
                    {stat.count}
                  </span>
                </div>
                <h3 className="text-sm font-semibold text-neutral-800 mb-1">
                  {stat.role}
                </h3>
                <p className="text-xs text-neutral-600">
                  {stat.percentage}%
                </p>
              </div>
            ))}
          </div>
        </div>
        
        {/* System Resources */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-medical-800 flex items-center">
              <BarChart3 className="h-6 w-6 mr-3 text-medical-600" />
              System Resources
            </h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-neutral-700">CPU Usage</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-health-400 to-health-500 rounded-full" style={{width: '67%'}}></div>
                </div>
                <span className="text-sm text-neutral-600">67%</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-neutral-700">Memory Usage</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-warning-400 to-warning-500 rounded-full" style={{width: '82%'}}></div>
                </div>
                <span className="text-sm text-neutral-600">82%</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-neutral-700">Disk Usage</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-medical-400 to-medical-500 rounded-full" style={{width: '45%'}}></div>
                </div>
                <span className="text-sm text-neutral-600">45%</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-neutral-700">Network I/O</span>
              <div className="flex items-center space-x-2">
                <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-health-400 to-health-500 rounded-full" style={{width: '34%'}}></div>
                </div>
                <span className="text-sm text-neutral-600">34%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Hospital Operations */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-medical-800 flex items-center">
            <Bed className="h-6 w-6 mr-3 text-medical-600" />
            Hospital Operations
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-gradient-to-r from-health-50/50 to-white rounded-xl border border-health-100">
            <div className="flex items-center space-x-3 mb-2">
              <Bed className="h-5 w-5 text-health-500" />
              <span className="font-semibold text-health-800">Bed Management</span>
            </div>
            <p className="text-sm text-neutral-600 mb-2">Available: 23/150 beds</p>
            <p className="text-xs text-neutral-500">85% occupancy rate</p>
          </div>
          
          <div className="p-4 bg-gradient-to-r from-medical-50/50 to-white rounded-xl border border-medical-100">
            <div className="flex items-center space-x-3 mb-2">
              <Calendar className="h-5 w-5 text-medical-500" />
              <span className="font-semibold text-medical-800">Surgery Schedule</span>
            </div>
            <p className="text-sm text-neutral-600 mb-2">Today: 8 surgeries</p>
            <p className="text-xs text-neutral-500">OR utilization: 92%</p>
          </div>
          
          <div className="p-4 bg-gradient-to-r from-warning-50/50 to-white rounded-xl border border-warning-100">
            <div className="flex items-center space-x-3 mb-2">
              <Users className="h-5 w-5 text-warning-500" />
              <span className="font-semibold text-warning-800">Ward Management</span>
            </div>
            <p className="text-sm text-neutral-600 mb-2">5 Wards active</p>
            <p className="text-xs text-neutral-500">Staff allocation optimal</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card card-health hover:scale-105 transition-all duration-300">
          <div className="text-center">
            <div className="p-4 bg-gradient-to-br from-health-500 to-health-600 rounded-2xl shadow-health mx-auto w-fit mb-4">
              <UserCog className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-bold text-health-800 mb-2">Staff Management</h3>
            <p className="text-sm text-health-600 mb-4">Add/update/remove staff & roles</p>
            <button 
              className="btn btn-health w-full"
              onClick={() => {
                alert('👥 Staff & Role Management\n\nHospital staff administration:\n\n👨‍⚕️ Staff Operations:\n• Add doctors, nurses, staff\n• Role assignment & permissions\n• Department assignments\n• Shift scheduling\n• License & certification tracking\n\n🔒 Access Control:\n• Role-based permissions\n• Department access rights\n• System feature access\n• Audit trail logging')
              }}
            >
              Manage Staff
            </button>
          </div>
        </div>

        <div className="card card-medical hover:scale-105 transition-all duration-300">
          <div className="text-center">
            <div className="p-4 bg-gradient-to-br from-medical-500 to-medical-600 rounded-2xl shadow-medical mx-auto w-fit mb-4">
              <BarChart3 className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-bold text-medical-800 mb-2">Finance & Billing</h3>
            <p className="text-sm text-medical-600 mb-4">Patient billing & payments</p>
            <button 
              className="btn btn-medical w-full"
              onClick={() => {
                alert('💰 Finance & Billing Management\n\nHospital financial operations:\n\n💵 Billing Operations:\n• Patient billing generation\n• Insurance claims processing\n• Payment tracking & collection\n• Discharge billing\n• Procedure cost calculation\n\n📈 Financial Analytics:\n• Revenue reporting\n• Outstanding payments\n• Insurance reimbursements\n• Department cost analysis')
              }}
            >
              Billing System
            </button>
          </div>
        </div>

        <div className="card card-warning hover:scale-105 transition-all duration-300">
          <div className="text-center">
            <div className="p-4 bg-gradient-to-br from-warning-500 to-warning-600 rounded-2xl shadow-warning mx-auto w-fit mb-4">
              <Database className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-bold text-warning-800 mb-2">Inventory</h3>
            <p className="text-sm text-warning-600 mb-4">Medical supplies & equipment</p>
            <button 
              className="btn btn-warning w-full"
              onClick={() => {
                alert('📦 Inventory Management System\n\nMedical supply & equipment tracking:\n\n💊 Medicine & Supplies:\n• Medicine stock levels\n• Medical equipment tracking\n• Automatic reorder alerts\n• Expiry date monitoring\n• Supplier management\n\n📊 Analytics & Reports:\n• Usage pattern analysis\n• Cost optimization\n• Waste reduction tracking\n• Budget planning')
              }}
            >
              Manage Inventory
            </button>
          </div>
        </div>

        <div className="card card-emergency hover:scale-105 transition-all duration-300">
          <div className="text-center">
            <div className="p-4 bg-gradient-to-br from-emergency-500 to-emergency-600 rounded-2xl shadow-emergency mx-auto w-fit mb-4">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-bold text-emergency-800 mb-2">Security Center</h3>
            <p className="text-sm text-emergency-600 mb-4">Advanced security monitoring</p>
            <button 
              className="btn btn-emergency w-full"
              onClick={() => {
                alert('🛡️ Advanced Security Center\n\nEnterprise security management:\n\n🔒 Threat Detection:\n• Real-time intrusion detection\n• Behavioral anomaly analysis\n• Failed login pattern analysis\n• Automated threat response\n• Security incident escalation\n\n📋 Compliance & Audit:\n• HIPAA compliance dashboard\n• SOC 2 audit preparation\n• Penetration testing reports\n• Security policy enforcement\n• Incident response playbooks')
              }}
            >
              Security Center
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
