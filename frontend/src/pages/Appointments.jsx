import React, { useState } from 'react'
import { 
  Calendar, 
  Plus, 
  Search, 
  Filter, 
  Eye, 
  Edit, 
  Trash2,
  Clock,
  User,
  CheckCircle,
  XCircle,
  AlertTriangle,
  MapPin
} from 'lucide-react'
import { useHealth } from '../context/HealthContext'

function Appointments() {
  const { appointments, patients, loading } = useHealth()
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  const filteredAppointments = appointments.filter(appointment => {
    const patient = patients.find(p => p.id === appointment.patientId)
    const matchesSearch = appointment.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (patient && patient.name.toLowerCase().includes(searchQuery.toLowerCase()))
    
    const matchesFilter = filterStatus === 'all' || appointment.status === filterStatus
    
    return matchesSearch && matchesFilter
  })

  const getStatusBadge = (status) => {
    switch (status) {
      case 'scheduled':
        return <span className="status-badge status-info">Scheduled</span>
      case 'completed':
        return <span className="status-badge status-healthy">Completed</span>
      case 'cancelled':
        return <span className="status-badge status-pending">Cancelled</span>
      case 'no_show':
        return <span className="status-badge status-warning">No Show</span>
      default:
        return <span className="status-badge status-pending">Unknown</span>
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'scheduled':
        return <Clock className="h-4 w-4 text-medical-500" />
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-health-500" />
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-neutral-500" />
      case 'no_show':
        return <AlertTriangle className="h-4 w-4 text-warning-500" />
      default:
        return <Clock className="h-4 w-4 text-neutral-500" />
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
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold font-display text-medical-800">Appointments</h1>
          <p className="mt-2 text-medical-600">
            Schedule and manage patient appointments and visits
          </p>
        </div>
        <button 
          className="btn btn-medical mt-4 sm:mt-0"
          onClick={() => {
            alert('📅 Schedule New Appointment\n\nThis would open an appointment scheduler with:\n\n👤 Patient Selection:\n• Search existing patients\n• Patient contact info\n• Medical history review\n\n📅 Scheduling Options:\n• Calendar view\n• Available time slots\n• Appointment duration\n• Recurring appointments\n\n🔔 Additional Features:\n• Email/SMS reminders\n• Video call setup\n• Pre-appointment forms\n• Insurance verification')
          }}
        >
          <Plus className="h-5 w-5 mr-2" />
          Schedule Appointment
        </button>
      </div>

      {/* Search and Filter */}
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-medical-400" />
            <input
              type="text"
              placeholder="Search appointments by type or patient..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input pl-10"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="input w-auto"
            >
              <option value="all">All Status</option>
              <option value="scheduled">Scheduled</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
              <option value="no_show">No Show</option>
            </select>
            <button className="btn btn-secondary">
              <Filter className="h-5 w-5 mr-2" />
              Filter
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
        <div className="card card-medical">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-neutral-600 uppercase tracking-wide">
                Total Appointments
              </p>
              <p className="text-2xl font-bold text-neutral-800 mt-1">
                {appointments.length}
              </p>
            </div>
            <Calendar className="h-8 w-8 text-medical-600" />
          </div>
        </div>
        
        <div className="card card-health">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-neutral-600 uppercase tracking-wide">
                Today's Appointments
              </p>
              <p className="text-2xl font-bold text-neutral-800 mt-1">
                {appointments.filter(apt => apt.date === new Date().toISOString().split('T')[0]).length}
              </p>
            </div>
            <CheckCircle className="h-8 w-8 text-health-600" />
          </div>
        </div>
        
        <div className="card card-warning">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-neutral-600 uppercase tracking-wide">
                No Shows
              </p>
              <p className="text-2xl font-bold text-neutral-800 mt-1">
                {appointments.filter(apt => apt.status === 'no_show').length}
              </p>
            </div>
            <AlertTriangle className="h-8 w-8 text-warning-600" />
          </div>
        </div>
        
        <div className="card card-medical">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-neutral-600 uppercase tracking-wide">
                This Week
              </p>
              <p className="text-2xl font-bold text-neutral-800 mt-1">
                24
              </p>
            </div>
            <Clock className="h-8 w-8 text-medical-600" />
          </div>
        </div>
      </div>

      {/* Appointments Table */}
      <div className="card">
        <div className="overflow-hidden">
          <table className="health-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Type</th>
                <th>Date & Time</th>
                <th>Duration</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAppointments.map((appointment) => {
                const patient = patients.find(p => p.id === appointment.patientId)
                return (
                  <tr key={appointment.id} className="hover:bg-medical-50/50">
                    <td>
                      <div className="flex items-center space-x-3">
                        <div className="h-10 w-10 bg-gradient-to-br from-health-500 to-health-600 rounded-full flex items-center justify-center">
                          <span className="text-white font-semibold text-sm">
                            {patient ? patient.name.split(' ').map(n => n[0]).join('') : '??'}
                          </span>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-neutral-800">
                            {patient ? patient.name : 'Unknown Patient'}
                          </p>
                          <p className="text-sm text-neutral-500">
                            {appointment.notes}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-medical-100 text-medical-800">
                        {appointment.type}
                      </span>
                    </td>
                    <td>
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2 text-sm text-neutral-600">
                          <Calendar className="h-3 w-3" />
                          <span>{new Date(appointment.date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-neutral-600">
                          <Clock className="h-3 w-3" />
                          <span>{appointment.time}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="text-sm text-neutral-700">
                        {appointment.duration} min
                      </span>
                    </td>
                    <td>
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(appointment.status)}
                        {getStatusBadge(appointment.status)}
                      </div>
                    </td>
                    <td>
                      <div className="flex items-center space-x-2">
                        <button className="p-2 text-medical-600 hover:text-medical-700 hover:bg-medical-50 rounded-lg transition-colors">
                          <Eye className="h-4 w-4" />
                        </button>
                        <button className="p-2 text-neutral-600 hover:text-neutral-700 hover:bg-neutral-50 rounded-lg transition-colors">
                          <Edit className="h-4 w-4" />
                        </button>
                        <button className="p-2 text-emergency-600 hover:text-emergency-700 hover:bg-emergency-50 rounded-lg transition-colors">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Appointments
