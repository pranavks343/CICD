import React, { createContext, useContext, useEffect, useState, useCallback } from 'react'

const RealtimeContext = createContext()

// Mock WebSocket service for demonstration
class MockWebSocketService {
  constructor() {
    this.listeners = new Map()
    this.isConnected = false
    this.reconnectAttempts = 0
    this.maxReconnectAttempts = 5
    this.reconnectDelay = 1000
  }

  connect() {
    // Simulate WebSocket connection
    this.isConnected = true
    this.reconnectAttempts = 0
    
    // Start sending mock real-time updates
    this.startMockUpdates()
    
    // Notify listeners about connection
    this.emit('connection', { status: 'connected' })
  }

  disconnect() {
    this.isConnected = false
    if (this.updateInterval) {
      clearInterval(this.updateInterval)
    }
    this.emit('connection', { status: 'disconnected' })
  }

  on(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, [])
    }
    this.listeners.get(event).push(callback)
  }

  off(event, callback) {
    if (this.listeners.has(event)) {
      const callbacks = this.listeners.get(event)
      const index = callbacks.indexOf(callback)
      if (index > -1) {
        callbacks.splice(index, 1)
      }
    }
  }

  emit(event, data) {
    if (this.listeners.has(event)) {
      this.listeners.get(event).forEach(callback => callback(data))
    }
  }

  startMockUpdates() {
    // Send updates every 5 seconds
    this.updateInterval = setInterval(() => {
      if (!this.isConnected) return

      // Generate random updates for different data types
      const updateTypes = [
        'system_stats',
        'patient_vitals',
        'medication_schedule',
        'appointments',
        'activities',
        'alerts'
      ]

      const randomType = updateTypes[Math.floor(Math.random() * updateTypes.length)]
      
      switch (randomType) {
        case 'system_stats':
          this.emit('system_stats', this.generateSystemStats())
          break
        case 'patient_vitals':
          this.emit('patient_vitals', this.generatePatientVitals())
          break
        case 'medication_schedule':
          this.emit('medication_schedule', this.generateMedicationUpdate())
          break
        case 'appointments':
          this.emit('appointments', this.generateAppointmentUpdate())
          break
        case 'activities':
          this.emit('activities', this.generateActivity())
          break
        case 'alerts':
          this.emit('alerts', this.generateAlert())
          break
      }
    }, 3000) // Update every 3 seconds for demo purposes

    // Send heartbeat every 30 seconds
    this.heartbeatInterval = setInterval(() => {
      if (this.isConnected) {
        this.emit('heartbeat', { timestamp: Date.now() })
      }
    }, 30000)
  }

  generateSystemStats() {
    return {
      totalUsers: Math.floor(Math.random() * 20) + 140,
      activeUsers: Math.floor(Math.random() * 10) + 35,
      systemUptime: (99.5 + Math.random() * 0.4).toFixed(1) + '%',
      activeSessions: Math.floor(Math.random() * 15) + 30,
      systemAlerts: Math.floor(Math.random() * 5),
      timestamp: Date.now()
    }
  }

  generatePatientVitals() {
    const patients = ['John Smith', 'Mary Johnson', 'Robert Wilson', 'Emily Davis', 'Michael Johnson']
    const patient = patients[Math.floor(Math.random() * patients.length)]
    
    return {
      patientName: patient,
      vitals: {
        heartRate: Math.floor(Math.random() * 40) + 60,
        bloodPressure: {
          systolic: Math.floor(Math.random() * 40) + 110,
          diastolic: Math.floor(Math.random() * 20) + 70
        },
        temperature: (96.5 + Math.random() * 4).toFixed(1),
        oxygenSaturation: Math.floor(Math.random() * 5) + 95,
        respiratoryRate: Math.floor(Math.random() * 8) + 12
      },
      timestamp: Date.now()
    }
  }

  generateMedicationUpdate() {
    const medications = ['Insulin', 'Antibiotics', 'Blood pressure med', 'Pain reliever', 'Anti-inflammatory']
    const patients = ['John Smith', 'Mary Johnson', 'Robert Wilson', 'Emily Davis']
    const statuses = ['administered', 'due', 'overdue', 'scheduled']
    
    return {
      patientName: patients[Math.floor(Math.random() * patients.length)],
      medication: medications[Math.floor(Math.random() * medications.length)],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      time: new Date(Date.now() + Math.random() * 3600000).toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      }),
      timestamp: Date.now()
    }
  }

  generateAppointmentUpdate() {
    const patients = ['Sarah Wilson', 'Robert Brown', 'Lisa Anderson', 'David Lee', 'Jennifer White']
    const types = ['Follow-up', 'Consultation', 'Check-up', 'Emergency', 'Routine']
    const statuses = ['scheduled', 'completed', 'cancelled', 'in-progress']
    
    return {
      patientName: patients[Math.floor(Math.random() * patients.length)],
      type: types[Math.floor(Math.random() * types.length)],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      time: new Date(Date.now() + Math.random() * 7200000).toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      }),
      timestamp: Date.now()
    }
  }

  generateActivity() {
    const activities = [
      'Patient checked in',
      'Lab results available',
      'Prescription updated',
      'Appointment scheduled',
      'Vitals recorded',
      'Medication administered',
      'Doctor consultation completed',
      'Nurse shift change',
      'System backup completed',
      'New user registered'
    ]
    
    const patients = ['John Smith', 'Mary Johnson', 'Robert Wilson', 'Emily Davis', 'Sarah Wilson']
    
    return {
      id: Date.now(),
      type: Math.random() > 0.5 ? 'patient' : 'system',
      message: activities[Math.floor(Math.random() * activities.length)],
      patient: Math.random() > 0.3 ? patients[Math.floor(Math.random() * patients.length)] : null,
      time: 'Just now',
      status: ['success', 'info', 'warning'][Math.floor(Math.random() * 3)],
      timestamp: Date.now()
    }
  }

  generateAlert() {
    const alertTypes = [
      { type: 'critical', message: 'Critical patient vitals detected', priority: 'urgent' },
      { type: 'warning', message: 'Medication due in 15 minutes', priority: 'high' },
      { type: 'info', message: 'Scheduled maintenance reminder', priority: 'normal' },
      { type: 'critical', message: 'System resource usage high', priority: 'urgent' },
      { type: 'warning', message: 'Patient appointment overdue', priority: 'high' }
    ]
    
    const alert = alertTypes[Math.floor(Math.random() * alertTypes.length)]
    const patients = ['John Smith', 'Mary Johnson', 'Robert Wilson', 'Emily Davis']
    
    return {
      id: Date.now(),
      ...alert,
      patient: Math.random() > 0.5 ? patients[Math.floor(Math.random() * patients.length)] : null,
      time: 'Just now',
      timestamp: Date.now()
    }
  }
}

export function RealtimeProvider({ children }) {
  const [wsService] = useState(() => new MockWebSocketService())
  const [isConnected, setIsConnected] = useState(false)
  const [lastHeartbeat, setLastHeartbeat] = useState(null)
  
  // Real-time data states
  const [systemStats, setSystemStats] = useState({
    totalUsers: 156,
    activeUsers: 43,
    systemUptime: '99.9%',
    activeSessions: 43,
    systemAlerts: 2
  })
  
  const [patientVitals, setPatientVitals] = useState(new Map())
  const [medicationUpdates, setMedicationUpdates] = useState([])
  const [appointmentUpdates, setAppointmentUpdates] = useState([])
  const [realtimeActivities, setRealtimeActivities] = useState([])
  const [alerts, setAlerts] = useState([])

  // Connection management
  useEffect(() => {
    const handleConnection = (data) => {
      setIsConnected(data.status === 'connected')
    }

    const handleHeartbeat = (data) => {
      setLastHeartbeat(data.timestamp)
    }

    // Real-time data handlers
    const handleSystemStats = (data) => {
      setSystemStats(data)
    }

    const handlePatientVitals = (data) => {
      setPatientVitals(prev => {
        const newMap = new Map(prev)
        newMap.set(data.patientName, data)
        return newMap
      })
    }

    const handleMedicationSchedule = (data) => {
      setMedicationUpdates(prev => [data, ...prev.slice(0, 9)]) // Keep last 10 updates
    }

    const handleAppointments = (data) => {
      setAppointmentUpdates(prev => [data, ...prev.slice(0, 9)]) // Keep last 10 updates
    }

    const handleActivities = (data) => {
      setRealtimeActivities(prev => [data, ...prev.slice(0, 19)]) // Keep last 20 activities
    }

    const handleAlerts = (data) => {
      setAlerts(prev => [data, ...prev.slice(0, 9)]) // Keep last 10 alerts
    }

    // Register event listeners
    wsService.on('connection', handleConnection)
    wsService.on('heartbeat', handleHeartbeat)
    wsService.on('system_stats', handleSystemStats)
    wsService.on('patient_vitals', handlePatientVitals)
    wsService.on('medication_schedule', handleMedicationSchedule)
    wsService.on('appointments', handleAppointments)
    wsService.on('activities', handleActivities)
    wsService.on('alerts', handleAlerts)

    // Connect to WebSocket
    wsService.connect()

    // Cleanup on unmount
    return () => {
      wsService.off('connection', handleConnection)
      wsService.off('heartbeat', handleHeartbeat)
      wsService.off('system_stats', handleSystemStats)
      wsService.off('patient_vitals', handlePatientVitals)
      wsService.off('medication_schedule', handleMedicationSchedule)
      wsService.off('appointments', handleAppointments)
      wsService.off('activities', handleActivities)
      wsService.off('alerts', handleAlerts)
      wsService.disconnect()
    }
  }, [wsService])

  // Utility functions
  const subscribeToUpdates = useCallback((eventType, callback) => {
    wsService.on(eventType, callback)
    return () => wsService.off(eventType, callback)
  }, [wsService])

  const getPatientVitals = useCallback((patientName) => {
    return patientVitals.get(patientName)
  }, [patientVitals])

  const getLatestActivities = useCallback((limit = 10) => {
    return realtimeActivities.slice(0, limit)
  }, [realtimeActivities])

  const getLatestAlerts = useCallback((limit = 5) => {
    return alerts.slice(0, limit)
  }, [alerts])

  const clearAlert = useCallback((alertId) => {
    setAlerts(prev => prev.filter(alert => alert.id !== alertId))
  }, [])

  const value = {
    // Connection status
    isConnected,
    lastHeartbeat,
    
    // Real-time data
    systemStats,
    patientVitals: Array.from(patientVitals.values()),
    medicationUpdates,
    appointmentUpdates,
    realtimeActivities,
    alerts,
    
    // Utility functions
    subscribeToUpdates,
    getPatientVitals,
    getLatestActivities,
    getLatestAlerts,
    clearAlert,
    
    // WebSocket service (for advanced usage)
    wsService
  }

  return (
    <RealtimeContext.Provider value={value}>
      {children}
    </RealtimeContext.Provider>
  )
}

export function useRealtime() {
  const context = useContext(RealtimeContext)
  if (!context) {
    throw new Error('useRealtime must be used within a RealtimeProvider')
  }
  return context
}

export default RealtimeContext
