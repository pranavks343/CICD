import React, { useState, useEffect } from 'react'
import { 
  UserCheck, 
  Thermometer, 
  Syringe, 
  Clock, 
  Activity,
  Heart,
  AlertTriangle,
  CheckCircle,
  Calendar,
  ClipboardList,
  Users,
  Plus,
  Monitor
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useHealth } from '../context/HealthContext'
import { useRealtimePatientVitals, useRealtimeMedications, useRealtimeAlerts } from '../hooks/useRealtimeData'

function NurseDashboard() {
  const { user } = useAuth()
  const { patients, loading } = useHealth()
  const { allVitals: patientVitals, isConnected: vitalsConnected } = useRealtimePatientVitals()
  const { medications: medicationUpdates, isConnected: medsConnected } = useRealtimeMedications({ limit: 3 })
  const { alerts: nursingAlerts } = useRealtimeAlerts({ limit: 5 })
  
  // State for display data
  const [displayStats, setDisplayStats] = useState(null)
  const [displayPatients, setDisplayPatients] = useState([])
  const [displayMedications, setDisplayMedications] = useState([])

  // Update nurse stats with real-time data
  useEffect(() => {
    const assignedPatients = vitalsConnected && patientVitals.length > 0 ? 
      Math.min(patientVitals.length, 12) : 12
    
    const vitalsDue = vitalsConnected ? 
      patientVitals.filter(p => p.vitals && (
        p.vitals.heartRate > 100 || p.vitals.temperature > 100.4
      )).length : 5
      
    const medicationsDue = medsConnected && medicationUpdates.length > 0 ?
      medicationUpdates.filter(med => med.status === 'due' || med.status === 'overdue').length : 8
      
    const tasksCompleted = Math.floor(Math.random() * 10) + 10
    
    setDisplayStats([
      {
        name: 'Assigned Patients',
        value: assignedPatients,
        icon: UserCheck,
        color: 'text-health-600',
        bgColor: 'from-health-50 to-health-100',
        borderColor: 'border-health-200',
        change: 'Current shift',
      },
      {
        name: 'Vitals to Record',
        value: vitalsDue,
        icon: Thermometer,
        color: 'text-warning-600',
        bgColor: 'from-warning-50 to-warning-100',
        borderColor: 'border-warning-200',
        change: 'Due now',
      },
      {
        name: 'Meds to Administer',
        value: medicationsDue,
        icon: Syringe,
        color: 'text-medical-600',
        bgColor: 'from-medical-50 to-medical-100',
        borderColor: 'border-medical-200',
        change: 'Scheduled doses',
      },
      {
        name: 'Tasks Completed',
        value: tasksCompleted,
        icon: CheckCircle,
        color: 'text-health-600',
        bgColor: 'from-health-50 to-health-100',
        borderColor: 'border-health-200',
        change: 'This shift',
      },
    ])
  }, [vitalsConnected, patientVitals, medsConnected, medicationUpdates])
  
  const nurseStats = displayStats || []

  // Update patient assignments with real-time vitals
  useEffect(() => {
    if (vitalsConnected && patientVitals.length > 0) {
      const patientsWithStatus = patientVitals.slice(0, 3).map((vital, index) => {
        const needsAttention = vital.vitals && (
          vital.vitals.heartRate > 100 || 
          vital.vitals.temperature > 100.4 ||
          vital.vitals.bloodPressure?.systolic > 140
        )
        
        return {
          id: index + 1,
          name: vital.patientName,
          room: `20${index + 1}${String.fromCharCode(65 + index)}`,
          condition: needsAttention ? 'Requires monitoring' : 'Stable condition',
          vitalsStatus: needsAttention ? 'due' : 'completed',
          medicationStatus: Math.random() > 0.5 ? 'due' : 'completed',
          priority: needsAttention ? 'urgent' : 'normal',
          vitals: vital.vitals
        }
      })
      setDisplayPatients(patientsWithStatus)
    } else {
      setDisplayPatients([
        {
          id: 1,
          name: 'John Smith',
          room: '201A',
          condition: 'Post-surgical care',
          vitalsStatus: 'due',
          medicationStatus: 'completed',
          priority: 'high'
        },
        {
          id: 2,
          name: 'Mary Johnson',
          room: '203B',
          condition: 'Pneumonia recovery',
          vitalsStatus: 'overdue',
          medicationStatus: 'due',
          priority: 'urgent'
        },
        {
          id: 3,
          name: 'Robert Wilson',
          room: '205C',
          condition: 'Diabetes monitoring',
          vitalsStatus: 'completed',
          medicationStatus: 'scheduled',
          priority: 'normal'
        }
      ])
    }
  }, [vitalsConnected, patientVitals])
  
  const assignedPatients = displayPatients

  // Update medication schedule with real-time data
  useEffect(() => {
    if (medsConnected && medicationUpdates.length > 0) {
      const scheduleWithDetails = medicationUpdates.slice(0, 3).map((med, index) => ({
        id: index + 1,
        patient: med.patientName,
        room: `20${index + 1}${String.fromCharCode(65 + index)}`,
        medication: med.medication,
        dosage: ['10 units', '500mg', '25mg'][index] || '1 tablet',
        time: med.time,
        status: med.status
      }))
      setDisplayMedications(scheduleWithDetails)
    } else {
      setDisplayMedications([
        {
          id: 1,
          patient: 'John Smith',
          room: '201A',
          medication: 'Insulin',
          dosage: '10 units',
          time: '10:00 AM',
          status: 'due'
        },
        {
          id: 2,
          patient: 'Mary Johnson',
          room: '203B',
          medication: 'Antibiotics',
          dosage: '500mg',
          time: '10:30 AM',
          status: 'overdue'
        },
        {
          id: 3,
          patient: 'Robert Wilson',
          room: '205C',
          medication: 'Blood pressure med',
          dosage: '25mg',
          time: '11:00 AM',
          status: 'scheduled'
        }
      ])
    }
  }, [medsConnected, medicationUpdates])
  
  const medicationSchedule = displayMedications

  const getVitalsStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'status-healthy'
      case 'due':
        return 'status-warning'
      case 'overdue':
        return 'status-critical'
      default:
        return 'status-pending'
    }
  }

  const getMedicationStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'status-healthy'
      case 'due':
        return 'status-warning'
      case 'overdue':
        return 'status-critical'
      case 'scheduled':
        return 'status-info'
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
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-health-500 to-health-600 rounded-2xl shadow-health mb-6">
          <UserCheck className="h-8 w-8 text-white" />
        </div>
        <h1 className="text-4xl font-bold font-display text-medical-800 mb-2">
          Patient Care Center
        </h1>
        <p className="text-lg text-medical-600">
          Nurse {user?.name || 'Care Provider'} • {user?.department || 'Medical-Surgical Unit'} • {user?.shift || 'Day Shift'}
        </p>
      </div>

      {/* Nurse Stats */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {nurseStats.map((stat) => {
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
        {/* Patient Monitoring */}
        <div className="lg:col-span-2">
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-medical-800 flex items-center">
                <Monitor className="h-6 w-6 mr-3 text-medical-600" />
                Patient Monitoring & Tasks
              </h2>
              <span className="status-badge status-info">
                {assignedPatients.length} patients
              </span>
            </div>
            
            <div className="space-y-4">
              {assignedPatients.map((patient) => (
                <div key={patient.id} className="flex items-center space-x-4 p-4 bg-gradient-to-r from-health-50/50 to-white rounded-xl border border-health-100 hover:shadow-md transition-all duration-300">
                  <div className="flex-shrink-0">
                    <div className="p-2 bg-white rounded-lg shadow-sm">
                      <UserCheck className="h-5 w-5 text-health-600" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <p className="text-sm font-semibold text-neutral-800">
                        {patient.name}
                      </p>
                      <span className="text-xs bg-medical-100 text-medical-700 px-2 py-1 rounded-full">
                        Room {patient.room}
                      </span>
                      <span className={`text-xs font-medium ${getPriorityColor(patient.priority)}`}>
                        ({patient.priority})
                      </span>
                    </div>
                    <p className="text-sm text-neutral-600">
                      {patient.condition}
                    </p>
                    <div className="flex items-center space-x-4 mt-1">
                      <div className="flex items-center space-x-1">
                        <Thermometer className="h-3 w-3 text-neutral-500" />
                        <span className={`text-xs status-badge ${getVitalsStatusColor(patient.vitalsStatus)}`}>
                          Vitals: {patient.vitalsStatus}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Syringe className="h-3 w-3 text-neutral-500" />
                        <span className={`text-xs status-badge ${getMedicationStatusColor(patient.medicationStatus)}`}>
                          Meds: {patient.medicationStatus}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Medication Administration */}
        <div>
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-medical-800 flex items-center">
                <Syringe className="h-6 w-6 mr-3 text-medical-600" />
                Medication Administration
              </h2>
              <div className="flex items-center space-x-2">
                <span className="status-badge status-warning">
                  {medicationSchedule.filter(med => med.status === 'due' || med.status === 'overdue').length} to give
                </span>
                {medsConnected && (
                  <span className="status-badge status-healthy text-xs">
                    Live
                  </span>
                )}
              </div>
            </div>
            
            <div className="space-y-4">
              {medicationSchedule.map((med) => (
                <div key={med.id} className="p-4 bg-gradient-to-r from-medical-50/50 to-white rounded-xl border border-medical-100 hover:shadow-md transition-all duration-300">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-neutral-800">
                      {med.time}
                    </span>
                    <span className={`status-badge ${getMedicationStatusColor(med.status)}`}>
                      {med.status}
                    </span>
                  </div>
                  <p className="text-sm text-neutral-800 font-medium">
                    {med.patient} - Room {med.room}
                  </p>
                  <p className="text-xs text-neutral-600">
                    {med.medication} • {med.dosage}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Patient Care Priorities */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-medical-800 flex items-center">
            <Heart className="h-6 w-6 mr-3 text-medical-600" />
            Priority Care Tasks
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 bg-gradient-to-r from-emergency-50/50 to-white rounded-xl border border-emergency-100">
            <div className="flex items-center space-x-2 mb-2">
              <AlertTriangle className="h-4 w-4 text-emergency-500" />
              <span className="font-semibold text-emergency-800 text-sm">Critical</span>
            </div>
            <p className="text-lg font-bold text-neutral-800">2</p>
            <p className="text-xs text-neutral-600">High priority patients</p>
          </div>
          
          <div className="p-4 bg-gradient-to-r from-warning-50/50 to-white rounded-xl border border-warning-100">
            <div className="flex items-center space-x-2 mb-2">
              <Thermometer className="h-4 w-4 text-warning-500" />
              <span className="font-semibold text-warning-800 text-sm">Vitals Due</span>
            </div>
            <p className="text-lg font-bold text-neutral-800">5</p>
            <p className="text-xs text-neutral-600">Next 30 minutes</p>
          </div>
          
          <div className="p-4 bg-gradient-to-r from-medical-50/50 to-white rounded-xl border border-medical-100">
            <div className="flex items-center space-x-2 mb-2">
              <Syringe className="h-4 w-4 text-medical-500" />
              <span className="font-semibold text-medical-800 text-sm">Meds Due</span>
            </div>
            <p className="text-lg font-bold text-neutral-800">3</p>
            <p className="text-xs text-neutral-600">Overdue medications</p>
          </div>
          
          <div className="p-4 bg-gradient-to-r from-health-50/50 to-white rounded-xl border border-health-100">
            <div className="flex items-center space-x-2 mb-2">
              <CheckCircle className="h-4 w-4 text-health-500" />
              <span className="font-semibold text-health-800 text-sm">Completed</span>
            </div>
            <p className="text-lg font-bold text-neutral-800">18</p>
            <p className="text-xs text-neutral-600">Tasks today</p>
          </div>
        </div>
        
        <div className="mt-6 p-4 bg-gradient-to-r from-health-50/30 to-medical-50/30 rounded-xl border border-health-100">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-medical-800 mb-1">Shift Progress</h3>
              <p className="text-sm text-neutral-600">6 hours remaining • 75% tasks completed</p>
            </div>
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm">
              <div className="text-center">
                <div className="text-lg font-bold text-health-600">75%</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card card-health hover:scale-105 transition-all duration-300">
          <div className="text-center">
            <div className="p-4 bg-gradient-to-br from-health-500 to-health-600 rounded-2xl shadow-health mx-auto w-fit mb-4">
              <Thermometer className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-bold text-health-800 mb-2">Record Vitals</h3>
            <p className="text-sm text-health-600 mb-4">Patient vital sign tracking</p>
            <button 
              className="btn btn-health w-full"
              onClick={() => {
                alert('🌡️ Vital Signs Recording\n\nComprehensive vital monitoring:\n\n📊 Vital Signs:\n• Blood pressure measurement\n• Heart rate & rhythm\n• Temperature recording\n• Respiratory rate\n• Oxygen saturation\n• Pain scale assessment\n\n🚨 Alert System:\n• Abnormal value alerts\n• Automatic physician notification\n• Trend monitoring\n• Critical value escalation')
              }}
            >
              Record Vitals
            </button>
          </div>
        </div>

        <div className="card card-medical hover:scale-105 transition-all duration-300">
          <div className="text-center">
            <div className="p-4 bg-gradient-to-br from-medical-500 to-medical-600 rounded-2xl shadow-medical mx-auto w-fit mb-4">
              <Syringe className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-bold text-medical-800 mb-2">Give Medications</h3>
            <p className="text-sm text-medical-600 mb-4">Barcode verification & tracking</p>
            <button 
              className="btn btn-medical w-full"
              onClick={() => {
                alert('💉 Medication Administration\n\nSafe medication delivery:\n\n🔍 Safety Verification:\n• Barcode scanning\n• Patient ID verification\n• Right dose confirmation\n• Allergy checking\n• Time verification\n\n📋 Documentation:\n• Given/missed status\n• Administration time\n• Patient response\n• Side effect monitoring\n• Automatic MAR updates')
              }}
            >
              Give Medication
            </button>
          </div>
        </div>

        <div className="card card-warning hover:scale-105 transition-all duration-300">
          <div className="text-center">
            <div className="p-4 bg-gradient-to-br from-warning-500 to-warning-600 rounded-2xl shadow-warning mx-auto w-fit mb-4">
              <Monitor className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-bold text-warning-800 mb-2">Execute Tasks</h3>
            <p className="text-sm text-warning-600 mb-4">Doctor-ordered procedures</p>
            <button 
              className="btn btn-warning w-full"
              onClick={() => {
                alert('📺 Task Execution\n\nImplementing doctor orders:\n\n🚑 Nursing Tasks:\n• IV insertion & monitoring\n• Wound dressing changes\n• Patient positioning\n• Specimen collection\n• Treatment procedures\n\n📋 Task Tracking:\n• Order verification\n• Completion documentation\n• Patient response recording\n• Physician updates\n• Care plan adherence')
              }}
            >
              Execute Tasks
            </button>
          </div>
        </div>

        <div className="card card-health hover:scale-105 transition-all duration-300">
          <div className="text-center">
            <div className="p-4 bg-gradient-to-br from-health-500 to-health-600 rounded-2xl shadow-health mx-auto w-fit mb-4">
              <ClipboardList className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-lg font-bold text-health-800 mb-2">Shift Handover</h3>
            <p className="text-sm text-health-600 mb-4">End-of-shift reporting</p>
            <button 
              className="btn btn-health w-full"
              onClick={() => {
                alert('📋 Shift Handover Report\n\nShift-to-shift continuity:\n\n📝 Handover Report:\n• Patient status updates\n• Medications given/missed\n• Vital signs summary\n• Incidents or concerns\n• Pending tasks\n\n🔄 Communication:\n• Next shift priorities\n• Doctor orders status\n• Family updates\n• Special instructions\n• Equipment issues')
              }}
            >
              Shift Report
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NurseDashboard
