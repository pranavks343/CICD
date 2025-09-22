import React, { useState, useEffect } from 'react'
import { 
  Users, 
  Pill, 
  FileText, 
  Calendar,
  Heart,
  Activity,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Stethoscope,
  Shield,
  Zap
} from 'lucide-react'
import { useHealth } from '../context/HealthContext'
import { useRealtimePatientVitals, useRealtimeActivities, useRealtimeAlerts, useRealtimeConnection } from '../hooks/useRealtimeData'

function Dashboard() {
  const { patients, prescriptions, labReports, appointments, loading } = useHealth()
  const { allVitals: patientVitals, isConnected: vitalsConnected } = useRealtimePatientVitals()
  const { activities: liveActivities, isConnected: activitiesConnected } = useRealtimeActivities({ limit: 4 })
  const { alerts: realtimeAlerts } = useRealtimeAlerts({ limit: 3 })
  const { isConnected, connectionQuality } = useRealtimeConnection()
  
  // State for display data
  const [displayStats, setDisplayStats] = useState(null)
  const [displayActivities, setDisplayActivities] = useState([])
  const [displayAlerts, setDisplayAlerts] = useState([])

  // Update stats with real-time data
  useEffect(() => {
    const totalPatients = vitalsConnected && patientVitals.length > 0 ? 
      patientVitals.length : patients.length
    
    const criticalPatients = vitalsConnected ?
      patientVitals.filter(p => p.vitals && (
        p.vitals.heartRate > 100 || 
        p.vitals.temperature > 100.4 ||
        p.vitals.bloodPressure?.systolic > 140
      )).length : 0
      
    const todaysAppointments = appointments.filter(apt => 
      apt.date === new Date().toISOString().split('T')[0]
    ).length
    
    setDisplayStats([
      {
        name: 'Total Patients',
        value: totalPatients.toString(),
        change: criticalPatients > 0 ? `${criticalPatients} critical` : '+5%',
        changeType: criticalPatients > 0 ? 'negative' : 'positive',
        icon: Users,
        color: 'text-health-600',
        bgColor: 'from-health-50 to-health-100',
        borderColor: 'border-health-200',
      },
      {
        name: 'Active Prescriptions',
        value: prescriptions.length.toString(),
        change: '+12%',
        changeType: 'positive',
        icon: Pill,
        color: 'text-warning-600',
        bgColor: 'from-warning-50 to-warning-100',
        borderColor: 'border-warning-200',
      },
      {
        name: 'Lab Reports',
        value: labReports.length.toString(),
        change: '+8%',
        changeType: 'positive',
        icon: FileText,
        color: 'text-medical-600',
        bgColor: 'from-medical-50 to-medical-100',
        borderColor: 'border-medical-200',
      },
      {
        name: 'Today\'s Appointments',
        value: todaysAppointments.toString(),
        change: '+3',
        changeType: 'neutral',
        icon: Calendar,
        color: 'text-health-600',
        bgColor: 'from-health-50 to-health-100',
        borderColor: 'border-health-200',
      },
    ])
  }, [vitalsConnected, patientVitals, patients, prescriptions, labReports, appointments])
  
  const stats = displayStats || []

  // Update activities with real-time data
  useEffect(() => {
    if (activitiesConnected && liveActivities.length > 0) {
      const activitiesWithIcons = liveActivities.map((activity, index) => {
        let icon = CheckCircle
        if (activity.message.toLowerCase().includes('prescription')) icon = Pill
        else if (activity.message.toLowerCase().includes('lab')) icon = FileText
        else if (activity.message.toLowerCase().includes('appointment')) icon = Calendar
        else if (activity.message.toLowerCase().includes('vitals')) icon = Activity
        
        return {
          id: activity.id || index + 1,
          type: activity.type || 'system',
          patient: activity.patient || 'System',
          action: activity.message,
          time: activity.time,
          status: activity.status,
          icon: icon
        }
      })
      setDisplayActivities(activitiesWithIcons)
    } else {
      setDisplayActivities([
        {
          id: 1,
          type: 'appointment',
          patient: 'John Smith',
          action: 'Appointment completed',
          time: '2 minutes ago',
          status: 'completed',
          icon: CheckCircle,
        },
        {
          id: 2,
          type: 'prescription',
          patient: 'Emily Davis',
          action: 'New prescription added',
          time: '15 minutes ago',
          status: 'active',
          icon: Pill,
        },
        {
          id: 3,
          type: 'lab',
          patient: 'Michael Johnson',
          action: 'Lab results available',
          time: '1 hour ago',
          status: 'ready',
          icon: FileText,
        },
        {
          id: 4,
          type: 'appointment',
          patient: 'Sarah Wilson',
          action: 'Appointment scheduled',
          time: '2 hours ago',
          status: 'scheduled',
          icon: Calendar,
        },
      ])
    }
  }, [activitiesConnected, liveActivities])
  
  const recentActivities = displayActivities

  // Update urgent items with real-time alerts
  useEffect(() => {
    if (realtimeAlerts.length > 0) {
      const alertsWithIcons = realtimeAlerts.map((alert, index) => {
        let icon = AlertTriangle
        if (alert.message.toLowerCase().includes('prescription')) icon = Clock
        else if (alert.message.toLowerCase().includes('follow-up')) icon = Stethoscope
        else if (alert.message.toLowerCase().includes('vitals')) icon = Activity
        
        return {
          id: alert.id || index + 1,
          type: alert.type,
          title: alert.message,
          patient: alert.patient || 'System Alert',
          time: alert.time,
          icon: icon
        }
      })
      setDisplayAlerts(alertsWithIcons)
    } else {
      setDisplayAlerts([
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
      ])
    }
  }, [realtimeAlerts])
  
  const urgentItems = displayAlerts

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
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold font-display text-medical-800 mb-2">
          Analytics Dashboard
        </h1>
        <p className="text-lg text-medical-600">
          Comprehensive insights and performance metrics
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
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
                <div className={`p-3 rounded-xl bg-white/80 shadow-sm`}>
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
                        {activity.action}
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
              <div className="flex items-center space-x-2">
                <span className="status-badge status-critical">
                  {urgentItems.length}
                </span>
                <span className={`status-badge text-xs ${
                  isConnected ? 'status-healthy' : 'status-critical'
                }`}>
                  {isConnected ? 'Live' : 'Offline'}
                </span>
              </div>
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
                alert('🏥 Add New Patient\n\nOpening patient registration form...\n\nFeatures:\n• Personal Information\n• Medical History\n• Emergency Contacts\n• Insurance Details\n• Initial Assessment')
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
                alert('💊 Create New Prescription\n\nOpening prescription manager...\n\nFeatures:\n• Drug Database Search\n• Dosage Calculator\n• Interaction Checker\n• E-Prescription\n• Refill Management')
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
                alert('📅 Schedule New Appointment\n\nOpening appointment scheduler...\n\nFeatures:\n• Calendar Integration\n• Patient Selection\n• Time Slot Management\n• Reminder System\n• Video Call Setup')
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
                alert('📋 Upload Lab Report\n\nOpening lab report uploader...\n\nFeatures:\n• Multi-file Upload\n• OCR Text Recognition\n• Result Parsing\n• Patient Matching\n• Report Analysis')
              }}
            >
              Upload
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
