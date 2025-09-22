import React, { useState, useEffect } from 'react'
import { 
  Users, 
  Calendar, 
  Pill, 
  FileText, 
  Activity,
  Clock,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Stethoscope,
  Heart,
  Plus
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useHealth } from '../context/HealthContext'
import { useRealtimePatientVitals, useRealtimeActivities, useRealtimeAlerts, useRealtimeAppointments } from '../hooks/useRealtimeData'

function DoctorDashboard() {
  const { user } = useAuth()
  const { patients, prescriptions, appointments, loading } = useHealth()
  const { allVitals: patientVitals, isConnected: vitalsConnected } = useRealtimePatientVitals()
  const { activities: liveActivities } = useRealtimeActivities({ type: 'patient', limit: 3 })
  const { alerts: urgentAlerts } = useRealtimeAlerts({ priority: 'urgent', limit: 3 })
  const { appointments: liveAppointments } = useRealtimeAppointments({ limit: 3 })
  
  // State for display data
  const [displayStats, setDisplayStats] = useState(null)
  const [displayPatients, setDisplayPatients] = useState([])
  const [displayAppointments, setDisplayAppointments] = useState([])

  // Update display data based on real-time information
  useEffect(() => {
    const patientCount = vitalsConnected && patientVitals.length > 0 ? patientVitals.length : 24
    const criticalPatients = vitalsConnected ? 
      patientVitals.filter(p => p.vitals && (
        p.vitals.heartRate > 100 || 
        p.vitals.bloodPressure?.systolic > 140 ||
        p.vitals.temperature > 100.4
      )).length : 0
    
    const todaysConsultations = liveAppointments.length > 0 ? liveAppointments.length : 8
    const pendingDiagnoses = urgentAlerts.length > 0 ? urgentAlerts.length : 6
    
    setDisplayStats([
      {
        name: 'Patient Cases',
        value: patientCount,
        icon: Users,
        color: 'text-health-600',
        bgColor: 'from-health-50 to-health-100',
        borderColor: 'border-health-200',
        change: criticalPatients > 0 ? `${criticalPatients} need attention` : 'Active cases',
      },
      {
        name: 'Today\'s Consultations',
        value: todaysConsultations,
        icon: Calendar,
        color: 'text-medical-600',
        bgColor: 'from-medical-50 to-medical-100',
        borderColor: 'border-medical-200',
        change: '3 remaining',
      },
      {
        name: 'Prescriptions Written',
        value: prescriptions.length || 15,
        icon: Pill,
        color: 'text-warning-600',
        bgColor: 'from-warning-50 to-warning-100',
        borderColor: 'border-warning-200',
        change: 'This week',
      },
      {
        name: 'Diagnostic Reviews',
        value: pendingDiagnoses,
        icon: FileText,
        color: 'text-emergency-600',
        bgColor: 'from-emergency-50 to-emergency-100',
        borderColor: 'border-emergency-200',
        change: 'Lab & imaging results',
      },
    ])
  }, [vitalsConnected, patientVitals, liveAppointments, urgentAlerts, prescriptions])
  
  const doctorStats = displayStats || []

  // Update patient display with real-time vitals
  useEffect(() => {
    if (vitalsConnected && patientVitals.length > 0) {
      const patientsWithVitals = patientVitals.slice(0, 3).map((vital, index) => {
        const isHigh = vital.vitals && (
          vital.vitals.heartRate > 100 || 
          vital.vitals.bloodPressure?.systolic > 140 ||
          vital.vitals.temperature > 100.4
        )
        
        return {
          id: index + 1,
          name: vital.patientName,
          age: Math.floor(Math.random() * 40) + 25,
          condition: isHigh ? 'Elevated vitals' : 'Stable condition',
          lastVisit: 'Real-time monitoring',
          status: isHigh ? 'critical' : 'stable',
          priority: isHigh ? 'urgent' : 'normal',
          vitals: vital.vitals
        }
      })
      setDisplayPatients(patientsWithVitals)
    } else {
      setDisplayPatients([
        {
          id: 1,
          name: 'John Smith',
          age: 45,
          condition: 'Hypertension',
          lastVisit: '2 days ago',
          status: 'stable',
          priority: 'normal'
        },
        {
          id: 2,
          name: 'Emily Davis',
          age: 32,
          condition: 'Diabetes Type 2',
          lastVisit: '1 week ago',
          status: 'monitoring',
          priority: 'high'
        },
        {
          id: 3,
          name: 'Michael Johnson',
          age: 58,
          condition: 'Cardiac Arrhythmia',
          lastVisit: '3 days ago',
          status: 'critical',
          priority: 'urgent'
        }
      ])
    }
  }, [vitalsConnected, patientVitals])
  
  const recentPatients = displayPatients

  // Update appointments with real-time data
  useEffect(() => {
    if (liveAppointments.length > 0) {
      const appointmentsWithDetails = liveAppointments.slice(0, 3).map((apt, index) => ({
        id: index + 1,
        patient: apt.patientName,
        time: apt.time,
        type: apt.type,
        duration: '30 min',
        status: apt.status
      }))
      setDisplayAppointments(appointmentsWithDetails)
    } else {
      setDisplayAppointments([
        {
          id: 1,
          patient: 'Sarah Wilson',
          time: '10:00 AM',
          type: 'Follow-up',
          duration: '30 min'
        },
        {
          id: 2,
          patient: 'Robert Brown',
          time: '11:30 AM',
          type: 'Consultation',
          duration: '45 min'
        },
        {
          id: 3,
          patient: 'Lisa Anderson',
          time: '2:00 PM',
          type: 'Check-up',
          duration: '30 min'
        }
      ])
    }
  }, [liveAppointments])
  
  const upcomingAppointments = displayAppointments

  const getStatusColor = (status) => {
    switch (status) {
      case 'stable':
        return 'status-healthy'
      case 'monitoring':
        return 'status-warning'
      case 'critical':
        return 'status-critical'
      default:
        return 'status-pending'
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent':
        return 'text-emergency-600'
      case 'high':
        return 'text-warning-600'
      case 'normal':
        return 'text-health-600'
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
          <Stethoscope className="h-8 w-8 text-white" />
        </div>
        <h1 className="text-4xl font-bold font-display text-medical-800 mb-2">
          Clinical Care Dashboard
        </h1>
        <p className="text-lg text-medical-600">
          Dr. {user?.name || 'Doctor'} • {user?.specialization || 'Internal Medicine'} • {user?.department || 'Medical Department'}
        </p>
      </div>

      {/* Doctor Stats */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {doctorStats.map((stat) => {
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
        {/* Patient Case Files */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-medical-800 flex items-center">
                <FileText className="h-6 w-6 mr-3 text-medical-600" />
                Active Patient Cases
              </h2>
              <button className="btn btn-ghost">
                View EHR
              </button>
            </div>
            
            <div className="space-y-4">
              {recentPatients.map((patient) => (
                <div key={patient.id} className="flex items-center space-x-4 p-4 bg-gradient-to-r from-medical-50/50 to-white rounded-xl border border-medical-100 hover:shadow-md transition-all duration-300">
                  <div className="flex-shrink-0">
                    <div className="p-2 bg-white rounded-lg shadow-sm">
                      <Users className="h-5 w-5 text-medical-600" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <p className="text-sm font-semibold text-neutral-800">
                        {patient.name}
                      </p>
                      <span className={`text-xs font-medium ${getPriorityColor(patient.priority)}`}>
                        ({patient.priority})
                      </span>
                    </div>
                    <p className="text-sm text-neutral-600">
                      {patient.condition} • Age {patient.age}
                    </p>
                    <p className="text-xs text-neutral-500">
                      Last visit: {patient.lastVisit}
                    </p>
                  </div>
                  <div className="flex-shrink-0">
                    <span className={`status-badge ${getStatusColor(patient.status)}`}>
                      {patient.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Today's Schedule */}
        <div>
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-medical-800 flex items-center">
                <Calendar className="h-6 w-6 mr-3 text-medical-600" />
                Today's Schedule
              </h2>
              <div className="flex items-center space-x-2">
                <span className="status-badge status-info">
                  {upcomingAppointments.length} appointments
                </span>
                {vitalsConnected && (
                  <span className="status-badge status-healthy text-xs">
                    Live
                  </span>
                )}
              </div>
            </div>
            
            <div className="space-y-4">
              {upcomingAppointments.map((appointment) => (
                <div key={appointment.id} className="p-4 bg-gradient-to-r from-health-50/50 to-white rounded-xl border border-health-100 hover:shadow-md transition-all duration-300">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-neutral-800">
                      {appointment.time}
                    </span>
                    <span className="text-xs text-health-600 bg-health-100 px-2 py-1 rounded-full">
                      {appointment.duration}
                    </span>
                  </div>
                  <p className="text-sm text-neutral-800 font-medium">
                    {appointment.patient}
                  </p>
                  <p className="text-xs text-neutral-600">
                    {appointment.type}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Clinical Analytics & Outcomes */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-medical-800 flex items-center">
            <TrendingUp className="h-6 w-6 mr-3 text-medical-600" />
            Clinical Analytics & Outcomes
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-gradient-to-r from-emergency-50/50 to-white rounded-xl border border-emergency-100">
            <div className="flex items-center space-x-3 mb-2">
              <AlertTriangle className="h-5 w-5 text-emergency-500" />
              <span className="font-semibold text-emergency-800">Drug Interaction Alert</span>
            </div>
            <p className="text-sm text-neutral-600 mb-2">Patient: Michael Johnson</p>
            <p className="text-xs text-neutral-500">Warfarin + New prescription - Review needed</p>
          </div>
          
          <div className="p-4 bg-gradient-to-r from-warning-50/50 to-white rounded-xl border border-warning-100">
            <div className="flex items-center space-x-3 mb-2">
              <FileText className="h-5 w-5 text-warning-500" />
              <span className="font-semibold text-warning-800">Diagnostic Results</span>
            </div>
            <p className="text-sm text-neutral-600 mb-2">3 Lab reports ready</p>
            <p className="text-xs text-neutral-500">Requires clinical interpretation</p>
          </div>
          
          <div className="p-4 bg-gradient-to-r from-medical-50/50 to-white rounded-xl border border-medical-100">
            <div className="flex items-center space-x-3 mb-2">
              <TrendingUp className="h-5 w-5 text-medical-500" />
              <span className="font-semibold text-medical-800">Chronic Care Trends</span>
            </div>
            <p className="text-sm text-neutral-600 mb-2">Diabetic Patients</p>
            <p className="text-xs text-neutral-500">85% showing improved HbA1c levels</p>
          </div>
          
          <div className="p-4 bg-gradient-to-r from-health-50/50 to-white rounded-xl border border-health-100">
            <div className="flex items-center space-x-3 mb-2">
              <CheckCircle className="h-5 w-5 text-health-500" />
              <span className="font-semibold text-health-800">Treatment Outcomes</span>
            </div>
            <p className="text-sm text-neutral-600 mb-2">Recovery Rate</p>
            <p className="text-xs text-neutral-500">92% positive outcomes this month</p>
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
            <h3 className="text-lg font-bold text-health-800 mb-2">Diagnosis & Notes</h3>
            <p className="text-sm text-health-600 mb-4">Create diagnosis & treatment plans</p>
            <button 
              className="btn btn-health w-full"
              onClick={() => {
                alert('🏥 Diagnosis & Treatment Planning\n\nClinical decision-making tools:\n\n📋 Diagnostic Tools:\n• ICD-10 code lookup\n• Differential diagnosis assistant\n• Clinical decision trees\n• Evidence-based guidelines\n• Treatment protocol templates\n\n📝 Documentation:\n• SOAP note templates\n• Treatment plan builder\n• Progress note generator\n• Consultation reports')
              }}
            >
              Create Diagnosis
            </button>
          </div>
        </div>

        <div className="card card-medical hover:scale-105 transition-all duration-300">
          <div className="text-center">
            <div className="p-4 bg-gradient-to-br from-medical-500 to-medical-600 rounded-2xl shadow-medical mx-auto w-fit mb-4">
              <Pill className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-bold text-medical-800 mb-2">Write Prescription</h3>
            <p className="text-sm text-medical-600 mb-4">Electronic prescribing system</p>
            <button 
              className="btn btn-medical w-full"
              onClick={() => {
                alert('💊 Electronic Prescribing\n\nComprehensive prescription management:\n\n📝 Prescription Features:\n• Drug database search\n• Dosage calculators\n• Interaction checking\n• Allergy alerts\n• Generic substitutions\n\n🔒 Safety & Compliance:\n• DEA number verification\n• Controlled substance tracking\n• Insurance formulary check\n• Electronic signature\n• Prescription history')
              }}
            >
              Write Prescription
            </button>
          </div>
        </div>

        <div className="card card-health hover:scale-105 transition-all duration-300">
          <div className="text-center">
            <div className="p-4 bg-gradient-to-br from-health-500 to-health-600 rounded-2xl shadow-health mx-auto w-fit mb-4">
              <FileText className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-bold text-health-800 mb-2">Order Lab & Imaging</h3>
            <p className="text-sm text-health-600 mb-4">Request tests & review results</p>
            <button 
              className="btn btn-health w-full"
              onClick={() => {
                alert('📋 Lab & Imaging Orders\n\nDiagnostic test management:\n\n🔬 Order Management:\n• Lab test ordering\n• Imaging requests (X-ray, CT, MRI)\n• Pathology consultations\n• Specialized testing\n• STAT order priorities\n\n📊 Results Review:\n• Result interpretation\n• Critical value alerts\n• Trend analysis\n• Reference range comparison\n• Report generation')
              }}
            >
              Order Tests
            </button>
          </div>
        </div>

        <div className="card card-medical hover:scale-105 transition-all duration-300">
          <div className="text-center">
            <div className="p-4 bg-gradient-to-br from-medical-500 to-medical-600 rounded-2xl shadow-medical mx-auto w-fit mb-4">
              <Calendar className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-bold text-medical-800 mb-2">Patient EHR Access</h3>
            <p className="text-sm text-medical-600 mb-4">Complete medical records</p>
            <button 
              className="btn btn-medical w-full"
              onClick={() => {
                alert('📅 Electronic Health Records\n\nComplete patient information:\n\n📋 Medical History:\n• Previous diagnoses\n• Treatment history\n• Surgical procedures\n• Medication history\n• Allergy information\n\n🔍 Clinical Data:\n• Lab results timeline\n• Imaging studies\n• Consultation notes\n• Progress reports\n• Family medical history')
              }}
            >
              Access EHR
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DoctorDashboard
