import React, { useState } from 'react'
import { 
  FileText, 
  Plus, 
  Search, 
  Filter, 
  Eye, 
  Download, 
  Share,
  Calendar,
  User,
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingUp
} from 'lucide-react'
import { useHealth } from '../context/HealthContext'

function LabReports() {
  const { labReports, patients, loading } = useHealth()
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')

  const filteredReports = labReports.filter(report => {
    const patient = patients.find(p => p.id === report.patientId)
    const matchesSearch = report.testName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (patient && patient.name.toLowerCase().includes(searchQuery.toLowerCase()))
    
    const matchesFilter = filterStatus === 'all' || report.status === filterStatus
    
    return matchesSearch && matchesFilter
  })

  const getStatusBadge = (status) => {
    switch (status) {
      case 'normal':
        return <span className="status-badge status-healthy">Normal</span>
      case 'mild_abnormal':
        return <span className="status-badge status-warning">Mild Abnormal</span>
      case 'abnormal':
        return <span className="status-badge status-critical">Abnormal</span>
      case 'pending':
        return <span className="status-badge status-pending">Pending</span>
      default:
        return <span className="status-badge status-pending">Unknown</span>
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
          <h1 className="text-3xl font-bold font-display text-medical-800">Lab Reports</h1>
          <p className="mt-2 text-medical-600">
            View and manage laboratory test results and reports
          </p>
        </div>
        <button 
          className="btn btn-medical mt-4 sm:mt-0"
          onClick={() => {
            alert('📋 Upload Lab Report\n\nThis would open a lab report upload interface with:\n\n📤 File Upload:\n• PDF/Image support\n• Drag & drop interface\n• Batch upload capability\n• OCR text recognition\n\n👤 Patient Assignment:\n• Patient search & selection\n• Automatic matching\n• Multiple patient reports\n\n🔬 Report Processing:\n• Test type classification\n• Result extraction\n• Normal range comparison\n• Critical value alerts')
          }}
        >
          <Plus className="h-5 w-5 mr-2" />
          Upload Report
        </button>
      </div>

      {/* Search and Filter */}
      <div className="card">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-medical-400" />
            <input
              type="text"
              placeholder="Search reports by test name or patient..."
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
              <option value="all">All Results</option>
              <option value="normal">Normal</option>
              <option value="mild_abnormal">Mild Abnormal</option>
              <option value="abnormal">Abnormal</option>
              <option value="pending">Pending</option>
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
                Total Reports
              </p>
              <p className="text-2xl font-bold text-neutral-800 mt-1">
                {labReports.length}
              </p>
            </div>
            <FileText className="h-8 w-8 text-medical-600" />
          </div>
        </div>
        
        <div className="card card-health">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-neutral-600 uppercase tracking-wide">
                Normal Results
              </p>
              <p className="text-2xl font-bold text-neutral-800 mt-1">
                {labReports.filter(r => r.status === 'normal').length}
              </p>
            </div>
            <CheckCircle className="h-8 w-8 text-health-600" />
          </div>
        </div>
        
        <div className="card card-warning">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-neutral-600 uppercase tracking-wide">
                Abnormal Results
              </p>
              <p className="text-2xl font-bold text-neutral-800 mt-1">
                {labReports.filter(r => r.status === 'abnormal' || r.status === 'mild_abnormal').length}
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
                +8
              </p>
            </div>
            <TrendingUp className="h-8 w-8 text-medical-600" />
          </div>
        </div>
      </div>

      {/* Reports Table */}
      <div className="card">
        <div className="overflow-hidden">
          <table className="health-table">
            <thead>
              <tr>
                <th>Test Name</th>
                <th>Patient</th>
                <th>Test Date</th>
                <th>Results</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredReports.map((report) => {
                const patient = patients.find(p => p.id === report.patientId)
                return (
                  <tr key={report.id} className="hover:bg-medical-50/50">
                    <td>
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-gradient-to-br from-medical-500 to-medical-600 rounded-lg">
                          <FileText className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-neutral-800">
                            {report.testName}
                          </p>
                          <p className="text-sm text-neutral-500">
                            Ordered by {report.orderedBy}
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
                      <div className="flex items-center space-x-2 text-sm text-neutral-600">
                        <Calendar className="h-3 w-3" />
                        <span>{new Date(report.testDate).toLocaleDateString()}</span>
                      </div>
                    </td>
                    <td>
                      <div className="space-y-1">
                        {Object.entries(report.results).slice(0, 2).map(([key, value]) => (
                          <div key={key} className="text-sm">
                            <span className="text-neutral-600">{key}: </span>
                            <span className="text-neutral-800 font-medium">{value}</span>
                          </div>
                        ))}
                        {Object.keys(report.results).length > 2 && (
                          <span className="text-xs text-neutral-500">
                            +{Object.keys(report.results).length - 2} more values
                          </span>
                        )}
                      </div>
                    </td>
                    <td>
                      {getStatusBadge(report.status)}
                    </td>
                    <td>
                      <div className="flex items-center space-x-2">
                        <button className="p-2 text-medical-600 hover:text-medical-700 hover:bg-medical-50 rounded-lg transition-colors">
                          <Eye className="h-4 w-4" />
                        </button>
                        <button className="p-2 text-neutral-600 hover:text-neutral-700 hover:bg-neutral-50 rounded-lg transition-colors">
                          <Download className="h-4 w-4" />
                        </button>
                        <button className="p-2 text-neutral-600 hover:text-neutral-700 hover:bg-neutral-50 rounded-lg transition-colors">
                          <Share className="h-4 w-4" />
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

export default LabReports
