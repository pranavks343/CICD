import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

/**
 * Role-based route protection component
 * Ensures users can only access dashboards appropriate for their role
 */
function RoleBasedRoute({ children, allowedRoles, redirectTo = '/login' }) {
  const { user, isAuthenticated } = useAuth()

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to={redirectTo} replace />
  }

  // Check if user has required role
  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    // Redirect to appropriate dashboard based on user role
    const roleRedirects = {
      'admin': '/admin-dashboard',
      'doctor': '/doctor-dashboard', 
      'nurse': '/nurse-dashboard'
    }
    
    const userDashboard = roleRedirects[user?.role] || '/dashboard'
    return <Navigate to={userDashboard} replace />
  }

  return children
}

export default RoleBasedRoute
