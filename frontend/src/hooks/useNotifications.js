import { useState, useEffect, useCallback } from 'react'
import { useRealtime } from '../context/RealtimeContext'
import { useAuth } from '../context/AuthContext'
import { hasPermission, PERMISSIONS } from '../utils/rolePermissions'

/**
 * Custom hook for managing role-specific notifications
 * Filters and prioritizes notifications based on user role and permissions
 */
export function useNotifications() {
  const { user } = useAuth()
  const { alerts, clearAlert } = useRealtime()
  const [notifications, setNotifications] = useState([])
  const [unreadCount, setUnreadCount] = useState(0)

  // Filter notifications based on user role
  useEffect(() => {
    if (!user?.role || !alerts) return

    const roleSpecificNotifications = alerts.filter(alert => {
      // Admin notifications - system and operational alerts
      if (user.role === 'admin') {
        return alert.type === 'system' || 
               alert.message.toLowerCase().includes('user') ||
               alert.message.toLowerCase().includes('system') ||
               alert.message.toLowerCase().includes('security')
      }
      
      // Doctor notifications - clinical and diagnostic alerts
      if (user.role === 'doctor') {
        return alert.type === 'clinical' ||
               alert.message.toLowerCase().includes('lab') ||
               alert.message.toLowerCase().includes('diagnostic') ||
               alert.message.toLowerCase().includes('critical') ||
               alert.message.toLowerCase().includes('drug interaction')
      }
      
      // Nurse notifications - patient care and safety alerts
      if (user.role === 'nurse') {
        return alert.type === 'patient_care' ||
               alert.message.toLowerCase().includes('vital') ||
               alert.message.toLowerCase().includes('medication') ||
               alert.message.toLowerCase().includes('patient') ||
               alert.priority === 'urgent'
      }
      
      return false
    })

    setNotifications(roleSpecificNotifications)
    setUnreadCount(roleSpecificNotifications.length)
  }, [alerts, user?.role])

  // Mark notification as read
  const markAsRead = useCallback((notificationId) => {
    clearAlert(notificationId)
    setUnreadCount(prev => Math.max(0, prev - 1))
  }, [clearAlert])

  // Mark all notifications as read
  const markAllAsRead = useCallback(() => {
    notifications.forEach(notification => clearAlert(notification.id))
    setUnreadCount(0)
  }, [notifications, clearAlert])

  // Get priority notifications (urgent/critical only)
  const getPriorityNotifications = useCallback(() => {
    return notifications.filter(n => n.priority === 'urgent' || n.type === 'critical')
  }, [notifications])

  // Get notifications by type
  const getNotificationsByType = useCallback((type) => {
    return notifications.filter(n => n.type === type)
  }, [notifications])

  // Check if user should receive browser notifications
  const shouldShowBrowserNotification = useCallback((alert) => {
    if (!user?.role) return false

    // Critical alerts always show browser notifications
    if (alert.type === 'critical' || alert.priority === 'urgent') {
      return true
    }

    // Role-specific browser notification rules
    switch (user.role) {
      case 'admin':
        return alert.message.toLowerCase().includes('security') ||
               alert.message.toLowerCase().includes('system down')
      
      case 'doctor':
        return alert.message.toLowerCase().includes('critical') ||
               alert.message.toLowerCase().includes('drug interaction')
      
      case 'nurse':
        return alert.message.toLowerCase().includes('patient') ||
               alert.message.toLowerCase().includes('vital')
      
      default:
        return false
    }
  }, [user?.role])

  // Request browser notification permission
  const requestNotificationPermission = useCallback(async () => {
    if ('Notification' in window && Notification.permission === 'default') {
      const permission = await Notification.requestPermission()
      return permission === 'granted'
    }
    return Notification.permission === 'granted'
  }, [])

  // Show browser notification
  const showBrowserNotification = useCallback((alert) => {
    if (!shouldShowBrowserNotification(alert)) return

    if ('Notification' in window && Notification.permission === 'granted') {
      const notification = new Notification(`Healthcare Alert - ${alert.type}`, {
        body: alert.message,
        icon: '/favicon.ico',
        badge: '/favicon.ico',
        tag: alert.id,
        requireInteraction: alert.priority === 'urgent'
      })

      // Auto-close after 5 seconds unless it's urgent
      if (alert.priority !== 'urgent') {
        setTimeout(() => notification.close(), 5000)
      }

      // Handle notification click
      notification.onclick = () => {
        window.focus()
        markAsRead(alert.id)
        notification.close()
      }
    }
  }, [shouldShowBrowserNotification, markAsRead])

  // Auto-show browser notifications for new alerts
  useEffect(() => {
    notifications.forEach(notification => {
      if (shouldShowBrowserNotification(notification)) {
        showBrowserNotification(notification)
      }
    })
  }, [notifications, shouldShowBrowserNotification, showBrowserNotification])

  return {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    getPriorityNotifications,
    getNotificationsByType,
    requestNotificationPermission,
    showBrowserNotification
  }
}

/**
 * Hook for role-specific notification sounds
 */
export function useNotificationSounds() {
  const { user } = useAuth()
  
  const playNotificationSound = useCallback((alertType, priority) => {
    if (!user?.role) return

    // Create audio context for notification sounds
    const audioContext = new (window.AudioContext || window.webkitAudioContext)()
    
    const playTone = (frequency, duration, type = 'sine') => {
      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()
      
      oscillator.connect(gainNode)
      gainNode.connect(audioContext.destination)
      
      oscillator.frequency.value = frequency
      oscillator.type = type
      
      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime)
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration)
      
      oscillator.start(audioContext.currentTime)
      oscillator.stop(audioContext.currentTime + duration)
    }

    // Different sounds for different roles and priorities
    if (priority === 'urgent' || alertType === 'critical') {
      // Urgent: Three quick high beeps
      playTone(800, 0.2)
      setTimeout(() => playTone(800, 0.2), 300)
      setTimeout(() => playTone(800, 0.2), 600)
    } else {
      // Normal: Single gentle tone
      playTone(400, 0.5)
    }
  }, [user?.role])

  return { playNotificationSound }
}

export default useNotifications
