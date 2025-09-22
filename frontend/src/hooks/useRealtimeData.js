import { useState, useEffect, useCallback } from 'react'
import { useRealtime } from '../context/RealtimeContext'

// Hook for real-time system statistics
export function useRealtimeSystemStats() {
  const { systemStats, isConnected } = useRealtime()
  
  return {
    stats: systemStats,
    isConnected,
    lastUpdated: systemStats.timestamp
  }
}

// Hook for real-time patient vitals
export function useRealtimePatientVitals(patientName = null) {
  const { patientVitals, getPatientVitals, isConnected } = useRealtime()
  
  if (patientName) {
    return {
      vitals: getPatientVitals(patientName),
      isConnected
    }
  }
  
  return {
    allVitals: patientVitals,
    isConnected
  }
}

// Hook for real-time activities with filtering
export function useRealtimeActivities(options = {}) {
  const { getLatestActivities, isConnected } = useRealtime()
  const { limit = 10, type = null } = options
  
  const [filteredActivities, setFilteredActivities] = useState([])
  
  useEffect(() => {
    const activities = getLatestActivities(50) // Get more to filter
    let filtered = activities
    
    if (type) {
      filtered = activities.filter(activity => activity.type === type)
    }
    
    setFilteredActivities(filtered.slice(0, limit))
  }, [getLatestActivities, limit, type])
  
  return {
    activities: filteredActivities,
    isConnected
  }
}

// Hook for real-time alerts with priority filtering
export function useRealtimeAlerts(options = {}) {
  const { getLatestAlerts, clearAlert, isConnected } = useRealtime()
  const { priority = null, limit = 5 } = options
  
  const [filteredAlerts, setFilteredAlerts] = useState([])
  
  useEffect(() => {
    const alerts = getLatestAlerts(20) // Get more to filter
    let filtered = alerts
    
    if (priority) {
      filtered = alerts.filter(alert => alert.priority === priority)
    }
    
    setFilteredAlerts(filtered.slice(0, limit))
  }, [getLatestAlerts, priority, limit])
  
  return {
    alerts: filteredAlerts,
    clearAlert,
    isConnected
  }
}

// Hook for real-time medication updates
export function useRealtimeMedications(options = {}) {
  const { medicationUpdates, isConnected } = useRealtime()
  const { status = null, limit = 10 } = options
  
  const [filteredMedications, setFilteredMedications] = useState([])
  
  useEffect(() => {
    let filtered = medicationUpdates
    
    if (status) {
      filtered = medicationUpdates.filter(med => med.status === status)
    }
    
    setFilteredMedications(filtered.slice(0, limit))
  }, [medicationUpdates, status, limit])
  
  return {
    medications: filteredMedications,
    isConnected
  }
}

// Hook for real-time appointments
export function useRealtimeAppointments(options = {}) {
  const { appointmentUpdates, isConnected } = useRealtime()
  const { status = null, limit = 10 } = options
  
  const [filteredAppointments, setFiltereredAppointments] = useState([])
  
  useEffect(() => {
    let filtered = appointmentUpdates
    
    if (status) {
      filtered = appointmentUpdates.filter(apt => apt.status === status)
    }
    
    setFiltereredAppointments(filtered.slice(0, limit))
  }, [appointmentUpdates, status, limit])
  
  return {
    appointments: filteredAppointments,
    isConnected
  }
}

// Hook for connection status with reconnection handling
export function useRealtimeConnection() {
  const { isConnected, lastHeartbeat, wsService } = useRealtime()
  const [connectionQuality, setConnectionQuality] = useState('good')
  const [reconnectAttempts, setReconnectAttempts] = useState(0)
  
  useEffect(() => {
    if (!isConnected) {
      setConnectionQuality('disconnected')
      return
    }
    
    if (!lastHeartbeat) {
      setConnectionQuality('connecting')
      return
    }
    
    const timeSinceHeartbeat = Date.now() - lastHeartbeat
    
    if (timeSinceHeartbeat > 60000) { // More than 1 minute
      setConnectionQuality('poor')
    } else if (timeSinceHeartbeat > 30000) { // More than 30 seconds
      setConnectionQuality('fair')
    } else {
      setConnectionQuality('good')
    }
  }, [isConnected, lastHeartbeat])
  
  const reconnect = useCallback(() => {
    setReconnectAttempts(prev => prev + 1)
    wsService.disconnect()
    setTimeout(() => {
      wsService.connect()
    }, 1000)
  }, [wsService])
  
  return {
    isConnected,
    connectionQuality,
    lastHeartbeat,
    reconnectAttempts,
    reconnect
  }
}

// Hook for subscribing to specific real-time events
export function useRealtimeSubscription(eventType, callback, dependencies = []) {
  const { subscribeToUpdates } = useRealtime()
  
  useEffect(() => {
    const unsubscribe = subscribeToUpdates(eventType, callback)
    return unsubscribe
  }, [subscribeToUpdates, eventType, ...dependencies])
}

// Hook for dashboard-specific real-time data aggregation
export function useRealtimeDashboard(dashboardType) {
  const { systemStats, patientVitals, getLatestActivities, getLatestAlerts, isConnected } = useRealtime()
  const [dashboardData, setDashboardData] = useState({})
  
  useEffect(() => {
    const updateDashboardData = () => {
      const baseData = {
        isConnected,
        lastUpdated: Date.now()
      }
      
      switch (dashboardType) {
        case 'admin':
          setDashboardData({
            ...baseData,
            systemStats,
            recentActivities: getLatestActivities(5),
            criticalAlerts: getLatestAlerts(3).filter(alert => alert.type === 'critical'),
            totalPatients: patientVitals.length,
            activeUsers: systemStats.activeUsers || 0
          })
          break
          
        case 'doctor':
          setDashboardData({
            ...baseData,
            patientCount: patientVitals.length,
            criticalPatients: patientVitals.filter(p => p.vitals && (
              p.vitals.heartRate > 100 || 
              p.vitals.bloodPressure?.systolic > 140 ||
              p.vitals.temperature > 100.4
            )).length,
            recentActivities: getLatestActivities(5).filter(a => a.type === 'patient'),
            urgentAlerts: getLatestAlerts(5).filter(alert => alert.priority === 'urgent')
          })
          break
          
        case 'nurse':
          const medicationAlerts = getLatestAlerts(10).filter(alert => 
            alert.message.toLowerCase().includes('medication') ||
            alert.message.toLowerCase().includes('vitals')
          )
          
          setDashboardData({
            ...baseData,
            assignedPatients: Math.min(patientVitals.length, 12), // Nurses typically have 8-12 patients
            vitalsDue: Math.floor(Math.random() * 5) + 2, // Mock data for demo
            medicationsDue: medicationAlerts.length,
            tasksCompleted: Math.floor(Math.random() * 10) + 10,
            patientAlerts: medicationAlerts.slice(0, 3)
          })
          break
          
        case 'general':
        default:
          setDashboardData({
            ...baseData,
            totalPatients: patientVitals.length,
            recentActivities: getLatestActivities(10),
            systemHealth: systemStats.systemUptime || '99.9%',
            alerts: getLatestAlerts(5)
          })
          break
      }
    }
    
    updateDashboardData()
    
    // Update every 5 seconds
    const interval = setInterval(updateDashboardData, 5000)
    
    return () => clearInterval(interval)
  }, [dashboardType, systemStats, patientVitals, getLatestActivities, getLatestAlerts, isConnected])
  
  return dashboardData
}

// Hook for real-time notifications
export function useRealtimeNotifications() {
  const { getLatestAlerts, clearAlert } = useRealtime()
  const [notifications, setNotifications] = useState([])
  const [unreadCount, setUnreadCount] = useState(0)
  
  useEffect(() => {
    const alerts = getLatestAlerts(20)
    const criticalAlerts = alerts.filter(alert => 
      alert.type === 'critical' || alert.priority === 'urgent'
    )
    
    setNotifications(criticalAlerts)
    setUnreadCount(criticalAlerts.length)
  }, [getLatestAlerts])
  
  const markAsRead = useCallback((alertId) => {
    clearAlert(alertId)
    setUnreadCount(prev => Math.max(0, prev - 1))
  }, [clearAlert])
  
  const markAllAsRead = useCallback(() => {
    notifications.forEach(notification => clearAlert(notification.id))
    setUnreadCount(0)
  }, [notifications, clearAlert])
  
  return {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead
  }
}
