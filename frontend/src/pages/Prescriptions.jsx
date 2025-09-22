import React, { useState } from 'react'
import { 
  Pill, 
  Plus, 
  Search, 
  Filter, 
  Eye, 
  Edit, 
  Trash2,
  Calendar,
  User,
  AlertTriangle,
  CheckCircle,
  Clock,
  FileText
} from 'lucide-react'
import { useHealth } from '../context/HealthContext'

function Prescriptions() {
  const { prescriptions, patients, loading } = useHealth()
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  const filteredPrescriptions = prescriptions.filter(prescription => {
    const patient = patients.find(p => p.id === prescription.patientId)
    const matchesSearch = prescription.medication.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (patient && patient.name.toLowerCase().includes(searchQuery.toLowerCase()))
    
    const matchesFilter = filterStatus === 'all' || prescription.status === filterStatus
    
    return matchesSearch && matchesFilter
  })

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active':
        return <span className="status-badge status-healthy">Active</span>
      case 'completed':
        return <span className="status-badge status-info">Completed</span>
      case 'expired':
        return <span className="status-badge status-warning">Expired</span>
      case 'cancelled':
        return <span className="status-badge status-pending">Cancelled</span>
      default:
        return <span className="status-badge status-pending">Unknown</span>
    }
  }

  const isExpiringSoon = (endDate) => {
    const end = new Date(endDate)
    const now = new Date()
    const daysUntilExpiry = Math.ceil((end - now) / (1000 * 60 * 60 * 24))
    return daysUntilExpiry <= 7 && daysUntilExpiry > 0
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
          <h1 className="text-3xl font-bold font-display text-medical-800">Prescriptions</h1>
          <p className="mt-2 text-medical-600">
            Manage patient medications and prescription records
          </p>
        </div>
        <button 
          className="btn btn-medical mt-4 sm:mt-0"
          onClick={() => {
            alert('💊 New Prescription\n\nThis would open a prescription creation form with:\n\n👤 Patient Selection:\n• Search existing patients\n• Patient medical history\n• Current medications\n\n💊 Medication Details:\n• Drug database search\n• Dosage calculator\n• Interaction checker\n• Generic alternatives\n\n📋 Prescription Info:\n• Duration & refills\n• Special instructions\n• Digital signature')
          }}
        >
          <Plus className="h-5 w-5 mr-2" />
          New Prescription
        </button>
      </div>

      {/* Search and Filter */}
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-medical-400" />
            <input
              type="text"
              placeholder="Search prescriptions by medication or patient..."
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
              <option value="completed">Completed</option>
              <option value="expired">Expired</option>
              <option value="cancelled">Cancelled</option>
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
                Total Prescriptions
              </p>
              <p className="text-2xl font-bold text-neutral-800 mt-1">
                {prescriptions.length}
              </p>
            </div>
            <Pill className="h-8 w-8 text-medical-600" />
          </div>
        </div>
        
        <div className="card card-health">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-neutral-600 uppercase tracking-wide">
                Active Prescriptions
              </p>
              <p className="text-2xl font-bold text-neutral-800 mt-1">
                {prescriptions.filter(p => p.status === 'active').length}
              </p>
            </div>
            <CheckCircle className="h-8 w-8 text-health-600" />
          </div>
        </div>
        
        <div className="card card-warning">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-neutral-600 uppercase tracking-wide">
                Expiring Soon
              </p>
              <p className="text-2xl font-bold text-neutral-800 mt-1">
                {prescriptions.filter(p => isExpiringSoon(p.endDate)).length}
              </p>
            </div>
            <AlertTriangle className="h-8 w-8 text-warning-600" />
          </div>
        </div>
        
        <div className="card card-medical">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-neutral-600 uppercase tracking-wide">
                This Month
              </p>
              <p className="text-2xl font-bold text-neutral-800 mt-1">
                +12
              </p>
            </div>
            <FileText className="h-8 w-8 text-medical-600" />
          </div>
        </div>
      </div>

      {/* Prescriptions Table */}
      <div className="card">
        <div className="overflow-hidden">
          <table className="health-table">
            <thead>
              <tr>
                <th>Medication</th>
                <th>Patient</th>
                <th>Dosage & Frequency</th>
                <th>Duration</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPrescriptions.map((prescription) => {
                const patient = patients.find(p => p.id === prescription.patientId)
                return (
                  <tr key={prescription.id} className="hover:bg-medical-50/50">
                    <td>
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-gradient-to-br from-warning-500 to-warning-600 rounded-lg">
                          <Pill className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-neutral-800">
                            {prescription.medication}
                          </p>
                          <p className="text-sm text-neutral-500">
                            {prescription.dosage}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="flex items-center space-x-2">
                        <User className="h-4 w-4 text-neutral-400" />
                        <span className="text-sm text-neutral-700">
                          {patient ? patient.name : 'Unknown Patient'}
                        </span>
                      </div>
                    </td>
                    <td>
                      <div className="space-y-1">
                        <p className="text-sm text-neutral-700">{prescription.dosage}</p>
                        <p className="text-sm text-neutral-500">{prescription.frequency}</p>
                      </div>
                    </td>
                    <td>
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2 text-sm text-neutral-600">
                          <Calendar className="h-3 w-3" />
                          <span>{new Date(prescription.startDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-neutral-600">
                          <Calendar className="h-3 w-3" />
                          <span>{new Date(prescription.endDate).toLocaleDateString()}</span>
                        </div>
                        {isExpiringSoon(prescription.endDate) && (
                          <span className="inline-flex items-center px-2 py-1 text-xs bg-warning-100 text-warning-800 rounded-full">
                            <AlertTriangle className="h-3 w-3 mr-1" />
                            Expiring Soon
                          </span>
                        )}
                      </div>
                    </td>
                    <td>
                      {getStatusBadge(prescription.status)}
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

      {/* Prescription Cards View (Mobile) */}
      <div className="block lg:hidden">
        <div className="grid grid-cols-1 gap-4">
          {filteredPrescriptions.map((prescription) => {
            const patient = patients.find(p => p.id === prescription.patientId)
            return (
              <div key={prescription.id} className="card">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-gradient-to-br from-warning-500 to-warning-600 rounded-lg">
                      <Pill className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-neutral-800">{prescription.medication}</h3>
                      <p className="text-sm text-neutral-500">{prescription.dosage}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <User className="h-3 w-3 text-neutral-400" />
                        <span className="text-sm text-neutral-600">
                          {patient ? patient.name : 'Unknown Patient'}
                        </span>
                      </div>
                    </div>
                  </div>
                  {getStatusBadge(prescription.status)}
                </div>
                
                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-neutral-600">Frequency:</span>
                    <span className="text-neutral-800">{prescription.frequency}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-neutral-600">Duration:</span>
                    <span className="text-neutral-800">
                      {new Date(prescription.startDate).toLocaleDateString()} - {new Date(prescription.endDate).toLocaleDateString()}
                    </span>
                  </div>
                  {isExpiringSoon(prescription.endDate) && (
                    <div className="flex items-center space-x-2 text-sm text-warning-600">
                      <AlertTriangle className="h-4 w-4" />
                      <span>Expiring within 7 days</span>
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center space-x-2 text-sm text-neutral-500">
                      <span>Refills: {prescription.refills}</span>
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
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Prescriptions
