import React, { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Header from './Header'
import RoleBasedSidebar from './RoleBasedSidebar'
import Home from '../pages/Home'
import DoctorDashboard from '../pages/DoctorDashboard'
import NurseDashboard from '../pages/NurseDashboard'
import AdminDashboard from '../pages/AdminDashboard'
import Dashboard from '../pages/Dashboard'
import PatientRecords from '../pages/PatientRecords'
import Prescriptions from '../pages/Prescriptions'
import LabReports from '../pages/LabReports'
import Appointments from '../pages/Appointments'
import Settings from '../pages/Settings'
import Users from '../pages/Users'
import { HealthProvider } from '../context/HealthContext'
import { useAuth } from '../context/AuthContext'

function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { hasRole } = useAuth()

  // Role-based dashboard routing
  const getDashboardComponent = () => {
    if (hasRole('doctor')) return <DoctorDashboard />
    if (hasRole('nurse')) return <NurseDashboard />
    if (hasRole('admin')) return <AdminDashboard />
    return <Dashboard /> // Default fallback
  }

  return (
    <HealthProvider>
      <div className="min-h-screen health-main flex flex-col">
        {/* Header */}
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        {/* Body */}
        <div className="flex flex-1">
          {/* Sidebar */}
          <RoleBasedSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

          {/* Main Content */}
          <main
            className={`flex-1 transition-all duration-300
              ${sidebarOpen ? 'ml-0' : 'ml-0'}
              lg:ml-56
            `}
          >
            <div className="p-3 lg:p-6">
              <Routes>
                <Route path="/home" element={<Home />} />
                <Route path="/dashboard" element={getDashboardComponent()} />
                <Route
                  path="/admin-dashboard"
                  element={hasRole('admin') ? <AdminDashboard /> : <Navigate to="/dashboard" />}
                />
                <Route path="/" element={<Navigate to="/home" replace />} />

                {/* Common routes */}
                <Route path="/patients" element={<PatientRecords />} />
                <Route path="/appointments" element={<Appointments />} />
                <Route path="/settings" element={<Settings />} />

                {/* Doctor-only routes */}
                {hasRole('doctor') && (
                  <>
                    <Route path="/prescriptions" element={<Prescriptions />} />
                    <Route path="/lab-reports" element={<LabReports />} />
                    <Route path="/medical-records" element={<PatientRecords />} />
                  </>
                )}

                {/* Nurse-only routes */}
                {hasRole('nurse') && (
                  <>
                    <Route path="/patient-care" element={<PatientRecords />} />
                    <Route path="/vitals" element={<PatientRecords />} />
                    <Route path="/medication-admin" element={<Prescriptions />} />
                    <Route path="/shift-reports" element={<PatientRecords />} />
                  </>
                )}

                {/* Admin-only routes */}
                {hasRole('admin') && (
                  <>
                    <Route path="/user-management" element={<Users />} />
                    <Route path="/users" element={<Users />} />
                    <Route path="/analytics" element={<Dashboard />} />
                    <Route path="/database" element={<Settings />} />
                    <Route path="/security" element={<Settings />} />
                    <Route path="/logs" element={<Dashboard />} />
                  </>
                )}

                {/* General users route (accessible to all roles) */}
                <Route path="/all-users" element={<Users />} />
              </Routes>
            </div>
          </main>
        </div>

        {/* Toast Notifications */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(14, 165, 233, 0.2)',
              borderRadius: '16px',
              boxShadow: '0 8px 32px rgba(14, 165, 233, 0.15)',
            },
            success: {
              iconTheme: {
                primary: '#22c55e',
                secondary: '#ffffff',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444',
                secondary: '#ffffff',
              },
            },
          }}
        />
      </div>
    </HealthProvider>
  )
}

export default MainLayout
