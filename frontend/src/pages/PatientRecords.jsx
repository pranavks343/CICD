import React, { useState } from 'react'
import { 
  Users, 
  Plus, 
  Search, 
  Filter, 
  Eye, 
  Edit, 
  Trash2,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Heart,
  AlertTriangle,
  CheckCircle
} from 'lucide-react'
import { useHealth } from '../context/HealthContext'

function PatientRecords() {
  const { patients, loading } = useHealth()
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         patient.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         patient.phone.includes(searchQuery)
    
    const matchesFilter = filterStatus === 'all' || patient.status === filterStatus
    
    return matchesSearch && matchesFilter
  })

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active':
        return <span className="status-badge status-healthy">Active</span>
      case 'inactive':
        return <span className="status-badge status-pending">Inactive</span>
      case 'critical':
        return <span className="status-badge status-critical">Critical</span>
      default:
        return <span className="status-badge status-pending">Unknown</span>
    }
  }

  const getPriorityIcon = (patient) => {
    if (patient.medicalHistory.some(condition => 
      ['Heart Disease', 'Diabetes Type 2'].includes(condition)
    )) {
      return <AlertTriangle className="h-4 w-4 text-emergency-500" />
    }
    return <CheckCircle className="h-4 w-4 text-health-500" />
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
          <h1 className="text-3xl font-bold font-display text-medical-800">Patient Records</h1>
          <p className="mt-2 text-medical-600">
            Manage and view patient information, medical history, and records
          </p>
        </div>
        <button 
          className="btn btn-medical mt-4 sm:mt-0"
          onClick={() => {
            alert('🏥 Add New Patient\n\nThis would open a comprehensive patient registration form with:\n\n📋 Personal Information:\n• Full Name & Demographics\n• Contact Information\n• Emergency Contacts\n\n🏥 Medical Information:\n• Medical History\n• Current Medications\n• Allergies & Conditions\n• Insurance Details')
          }}
        >
          <Plus className="h-5 w-5 mr-2" />
          Add New Patient
        </button>
      </div>

      {/* Search and Filter */}
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-medical-400" />
            <input
              type="text"
              placeholder="Search patients by name, email, or phone..."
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
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="critical">Critical</option>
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
        <div className="card card-health">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-neutral-600 uppercase tracking-wide">
                Total Patients
              </p>
              <p className="text-2xl font-bold text-neutral-800 mt-1">
                {patients.length}
              </p>
            </div>
            <Users className="h-8 w-8 text-health-600" />
          </div>
        </div>
        
        <div className="card card-medical">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-neutral-600 uppercase tracking-wide">
                Active Patients
              </p>
              <p className="text-2xl font-bold text-neutral-800 mt-1">
                {patients.filter(p => p.status === 'active').length}
              </p>
            </div>
            <CheckCircle className="h-8 w-8 text-medical-600" />
          </div>
        </div>
        
        <div className="card card-emergency">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-neutral-600 uppercase tracking-wide">
                Critical Cases
              </p>
              <p className="text-2xl font-bold text-neutral-800 mt-1">
                {patients.filter(p => p.status === 'critical').length}
              </p>
            </div>
            <AlertTriangle className="h-8 w-8 text-emergency-600" />
          </div>
        </div>
        
        <div className="card card-health">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-neutral-600 uppercase tracking-wide">
                New This Month
              </p>
              <p className="text-2xl font-bold text-neutral-800 mt-1">
                +5
              </p>
            </div>
            <Heart className="h-8 w-8 text-health-600" />
          </div>
        </div>
      </div>

      {/* Patient Table */}
      <div className="card">
        <div className="overflow-hidden">
          <table className="health-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Contact</th>
                <th>Medical History</th>
                <th>Last Visit</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map((patient) => (
                <tr key={patient.id} className="hover:bg-medical-50/50">
                  <td>
                    <div className="flex items-center space-x-3">
                      <div className="h-10 w-10 bg-gradient-to-br from-medical-500 to-medical-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-semibold text-sm">
                          {patient.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <p className="text-sm font-semibold text-neutral-800">
                            {patient.name}
                          </p>
                          {getPriorityIcon(patient)}
                        </div>
                        <p className="text-sm text-neutral-500">
                          {patient.age} years • {patient.gender}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2 text-sm text-neutral-600">
                        <Phone className="h-3 w-3" />
                        <span>{patient.phone}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-neutral-600">
                        <Mail className="h-3 w-3" />
                        <span>{patient.email}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="space-y-1">
                      {patient.medicalHistory.slice(0, 2).map((condition, index) => (
                        <span key={index} className="inline-block px-2 py-1 text-xs bg-medical-100 text-medical-700 rounded-full mr-1">
                          {condition}
                        </span>
                      ))}
                      {patient.medicalHistory.length > 2 && (
                        <span className="text-xs text-neutral-500">
                          +{patient.medicalHistory.length - 2} more
                        </span>
                      )}
                    </div>
                  </td>
                  <td>
                    <div className="flex items-center space-x-2 text-sm text-neutral-600">
                      <Calendar className="h-3 w-3" />
                      <span>{new Date(patient.lastVisit).toLocaleDateString()}</span>
                    </div>
                  </td>
                  <td>
                    {getStatusBadge(patient.status)}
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
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Patient Cards View (Mobile) */}
      <div className="block lg:hidden">
        <div className="grid grid-cols-1 gap-4">
          {filteredPatients.map((patient) => (
            <div key={patient.id} className="card">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-3">
                  <div className="h-12 w-12 bg-gradient-to-br from-medical-500 to-medical-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold">
                      {patient.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h3 className="font-semibold text-neutral-800">{patient.name}</h3>
                      {getPriorityIcon(patient)}
                    </div>
                    <p className="text-sm text-neutral-500">{patient.age} years • {patient.gender}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <Phone className="h-3 w-3 text-neutral-400" />
                      <span className="text-sm text-neutral-600">{patient.phone}</span>
                    </div>
                  </div>
                </div>
                {getStatusBadge(patient.status)}
              </div>
              
              <div className="mt-4 space-y-2">
                <div>
                  <p className="text-xs font-semibold text-neutral-600 uppercase tracking-wide">Medical History</p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {patient.medicalHistory.slice(0, 3).map((condition, index) => (
                      <span key={index} className="px-2 py-1 text-xs bg-medical-100 text-medical-700 rounded-full">
                        {condition}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center space-x-2 text-sm text-neutral-500">
                    <Calendar className="h-3 w-3" />
                    <span>Last visit: {new Date(patient.lastVisit).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <button className="p-2 text-medical-600 hover:bg-medical-50 rounded-lg">
                      <Eye className="h-4 w-4" />
                    </button>
                    <button className="p-2 text-neutral-600 hover:bg-neutral-50 rounded-lg">
                      <Edit className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default PatientRecords
