import React from 'react'
import { 
  Heart, 
  Users, 
  Pill, 
  FileText, 
  Calendar,
  Activity,
  TrendingUp,
  Shield,
  Clock,
  CheckCircle,
  AlertTriangle,
  Stethoscope,
  Database,
  Bell
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useHealth } from '../context/HealthContext'

function Home() {
  const { user } = useAuth()
  const { patients, prescriptions, labReports, appointments, loading } = useHealth()

  const quickStats = [
    {
      name: 'Total Patients',
      value: patients.length,
      icon: Users,
      color: 'text-health-600',
      bgColor: 'from-health-50 to-health-100',
      borderColor: 'border-health-200',
      change: '+5%',
    },
    {
      name: 'Active Prescriptions',
      value: prescriptions.length,
      icon: Pill,
      color: 'text-warning-600',
      bgColor: 'from-warning-50 to-warning-100',
      borderColor: 'border-warning-200',
      change: '+12%',
    },
    {
      name: 'Lab Reports',
      value: labReports.length,
      icon: FileText,
      color: 'text-medical-600',
      bgColor: 'from-medical-50 to-medical-100',
      borderColor: 'border-medical-200',
      change: '+8%',
    },
    {
      name: 'Today\'s Appointments',
      value: appointments.filter(apt => apt.date === new Date().toISOString().split('T')[0]).length,
      icon: Calendar,
      color: 'text-health-600',
      bgColor: 'from-health-50 to-health-100',
      borderColor: 'border-health-200',
      change: '+3',
    },
  ]

  const recentActivities = [
    {
      id: 1,
      type: 'appointment',
      title: 'Appointment Completed',
      patient: 'John Smith',
      time: '2 minutes ago',
      status: 'completed',
      icon: CheckCircle,
    },
    {
      id: 2,
      type: 'prescription',
      title: 'New Prescription Added',
      patient: 'Emily Davis',
      time: '15 minutes ago',
      status: 'active',
      icon: Pill,
    },
    {
      id: 3,
      type: 'lab',
      title: 'Lab Results Available',
      patient: 'Michael Johnson',
      time: '1 hour ago',
      status: 'ready',
      icon: FileText,
    },
    {
      id: 4,
      type: 'appointment',
      title: 'Appointment Scheduled',
      patient: 'Sarah Wilson',
      time: '2 hours ago',
      status: 'scheduled',
      icon: Calendar,
    },
  ]

  const urgentItems = [
    {
      id: 1,
      type: 'critical',
      title: 'Critical Lab Results',
      patient: 'Michael Johnson',
      time: '30 minutes ago',
      icon: AlertTriangle,
    },
    {
      id: 2,
      type: 'warning',
      title: 'Prescription Expiring',
      patient: 'John Smith',
      time: '1 hour ago',
      icon: Clock,
    },
    {
      id: 3,
      type: 'info',
      title: 'Follow-up Required',
      patient: 'Emily Davis',
      time: '2 hours ago',
      icon: Stethoscope,
    },
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'status-healthy'
      case 'active':
        return 'status-info'
      case 'ready':
        return 'status-healthy'
      case 'scheduled':
        return 'status-pending'
      default:
        return 'status-pending'
    }
  }

  const getUrgentColor = (type) => {
    switch (type) {
      case 'critical':
        return 'status-critical'
      case 'warning':
        return 'status-warning'
      case 'info':
        return 'status-info'
      default:
        return 'status-pending'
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
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Header */}
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-medical-500 to-medical-600 rounded-2xl shadow-medical mb-4">
          <Heart className="h-8 w-8 text-white" />
        </div>
        <h1 className="text-4xl font-bold font-display text-medical-800 mb-1">
          Welcome back, {user?.name || 'User'}!
        </h1>
        <p className="text-lg text-medical-600">
          Here's what's happening in your HealthVault system today
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {quickStats.map((stat) => {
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
                    {stat.change} from last month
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
        {/* Recent Activities */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-medical-800 flex items-center">
                <Activity className="h-6 w-6 mr-3 text-medical-600" />
                Recent Activities
              </h2>
              <button className="btn btn-ghost">
                View All
              </button>
            </div>
            
            <div className="space-y-4">
              {recentActivities.map((activity) => {
                const Icon = activity.icon
                return (
                  <div key={activity.id} className="flex items-center space-x-4 p-4 bg-gradient-to-r from-medical-50/50 to-white rounded-xl border border-medical-100 hover:shadow-md transition-all duration-300">
                    <div className="flex-shrink-0">
                      <div className="p-2 bg-white rounded-lg shadow-sm">
                        <Icon className="h-5 w-5 text-medical-600" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-neutral-800">
                        {activity.patient}
                      </p>
                      <p className="text-sm text-neutral-600">
                        {activity.title}
                      </p>
                    </div>
                    <div className="flex-shrink-0 flex items-center space-x-2">
                      <span className={`status-badge ${getStatusColor(activity.status)}`}>
                        {activity.status}
                      </span>
                      <span className="text-xs text-neutral-500">
                        {activity.time}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Urgent Items */}
        <div>
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-medical-800 flex items-center">
                <AlertTriangle className="h-6 w-6 mr-3 text-emergency-500" />
                Urgent Items
              </h2>
              <span className="status-badge status-critical">
                {urgentItems.length}
              </span>
            </div>
            
            <div className="space-y-4">
              {urgentItems.map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.id} className="p-4 bg-gradient-to-r from-emergency-50/50 to-white rounded-xl border border-emergency-100 hover:shadow-md transition-all duration-300">
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0">
                        <Icon className={`h-5 w-5 ${item.type === 'critical' ? 'text-emergency-500' : item.type === 'warning' ? 'text-warning-500' : 'text-medical-500'}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-neutral-800">
                          {item.title}
                        </p>
                        <p className="text-sm text-neutral-600">
                          {item.patient}
                        </p>
                        <p className="text-xs text-neutral-500 mt-1">
                          {item.time}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card card-health hover:scale-105 transition-all duration-300">
          <div className="text-center">
            <div className="p-4 bg-gradient-to-br from-health-500 to-health-600 rounded-2xl shadow-health mx-auto w-fit mb-4">
              <Users className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-bold text-health-800 mb-2">Add Patient</h3>
            <p className="text-sm text-health-600 mb-4">Register a new patient</p>
            <button 
              className="btn btn-health w-full"
              onClick={() => {
                alert('🏥 Add Patient Feature\n\nThis would open a form to add a new patient with:\n• Personal Information\n• Medical History\n• Contact Details\n• Insurance Information')
              }}
            >
              Add Patient
            </button>
          </div>
        </div>

        <div className="card card-medical hover:scale-105 transition-all duration-300">
          <div className="text-center">
            <div className="p-4 bg-gradient-to-br from-medical-500 to-medical-600 rounded-2xl shadow-medical mx-auto w-fit mb-4">
              <Pill className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-bold text-medical-800 mb-2">New Prescription</h3>
            <p className="text-sm text-medical-600 mb-4">Prescribe medication</p>
            <button 
              className="btn btn-medical w-full"
              onClick={() => {
                alert('💊 New Prescription Feature\n\nThis would open a prescription form with:\n• Patient Selection\n• Medication Search\n• Dosage & Instructions\n• Duration & Refills\n• Digital Signature')
              }}
            >
              Prescribe
            </button>
          </div>
        </div>

        <div className="card card-health hover:scale-105 transition-all duration-300">
          <div className="text-center">
            <div className="p-4 bg-gradient-to-br from-health-500 to-health-600 rounded-2xl shadow-health mx-auto w-fit mb-4">
              <Calendar className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-bold text-health-800 mb-2">Schedule Appointment</h3>
            <p className="text-sm text-health-600 mb-4">Book patient visit</p>
            <button 
              className="btn btn-health w-full"
              onClick={() => {
                alert('📅 Schedule Appointment Feature\n\nThis would open an appointment scheduler with:\n• Patient Selection\n• Date & Time Picker\n• Appointment Type\n• Duration Settings\n• Reminder Notifications')
              }}
            >
              Schedule
            </button>
          </div>
        </div>

        <div className="card card-medical hover:scale-105 transition-all duration-300">
          <div className="text-center">
            <div className="p-4 bg-gradient-to-br from-medical-500 to-medical-600 rounded-2xl shadow-medical mx-auto w-fit mb-4">
              <FileText className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-bold text-medical-800 mb-2">Lab Report</h3>
            <p className="text-sm text-medical-600 mb-4">Upload test results</p>
            <button 
              className="btn btn-medical w-full"
              onClick={() => {
                alert('📋 Lab Report Feature\n\nThis would open a lab report uploader with:\n• Patient Selection\n• Test Type Selection\n• File Upload (PDF/Images)\n• Results Entry\n• Doctor Notes & Analysis')
              }}
            >
              Upload
            </button>
          </div>
        </div>
      </div>

      {/* System Status */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-medical-800 flex items-center">
            <Shield className="h-6 w-6 mr-3 text-medical-600" />
            System Status
          </h2>
          <span className="status-badge status-healthy">All Systems Operational</span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center space-x-3 p-4 bg-gradient-to-r from-health-50 to-health-100 rounded-xl border border-health-200">
            <Database className="h-8 w-8 text-health-600" />
            <div>
              <p className="text-sm font-semibold text-health-800">Database</p>
              <p className="text-xs text-health-600">Connected & Secure</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3 p-4 bg-gradient-to-r from-medical-50 to-medical-100 rounded-xl border border-medical-200">
            <Shield className="h-8 w-8 text-medical-600" />
            <div>
              <p className="text-sm font-semibold text-medical-800">Security</p>
              <p className="text-xs text-medical-600">HIPAA Compliant</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3 p-4 bg-gradient-to-r from-health-50 to-health-100 rounded-xl border border-health-200">
            <Bell className="h-8 w-8 text-health-600" />
            <div>
              <p className="text-sm font-semibold text-health-800">Notifications</p>
              <p className="text-xs text-health-600">Active & Monitored</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
