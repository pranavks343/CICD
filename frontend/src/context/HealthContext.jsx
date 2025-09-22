import React, { createContext, useContext, useReducer, useEffect } from 'react'

const HealthContext = createContext()

// Initial state
const initialState = {
  patients: [],
  prescriptions: [],
  labReports: [],
  appointments: [],
  currentUser: null, // Will be set from AuthContext
  notifications: [],
  systemStatus: {
    isOnline: true,
    lastSync: new Date(),
    securityLevel: 'high',
  },
  loading: false,
  error: null,
}

// Action types
const ACTIONS = {
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  SET_PATIENTS: 'SET_PATIENTS',
  ADD_PATIENT: 'ADD_PATIENT',
  UPDATE_PATIENT: 'UPDATE_PATIENT',
  SET_PRESCRIPTIONS: 'SET_PRESCRIPTIONS',
  ADD_PRESCRIPTION: 'ADD_PRESCRIPTION',
  SET_LAB_REPORTS: 'SET_LAB_REPORTS',
  ADD_LAB_REPORT: 'ADD_LAB_REPORT',
  SET_APPOINTMENTS: 'SET_APPOINTMENTS',
  ADD_APPOINTMENT: 'ADD_APPOINTMENT',
  UPDATE_APPOINTMENT: 'UPDATE_APPOINTMENT',
  ADD_NOTIFICATION: 'ADD_NOTIFICATION',
  REMOVE_NOTIFICATION: 'REMOVE_NOTIFICATION',
  UPDATE_SYSTEM_STATUS: 'UPDATE_SYSTEM_STATUS',
}

// Reducer
function healthReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_LOADING:
      return { ...state, loading: action.payload }
    
    case ACTIONS.SET_ERROR:
      return { ...state, error: action.payload, loading: false }
    
    case ACTIONS.SET_PATIENTS:
      return { ...state, patients: action.payload, loading: false }
    
    case ACTIONS.ADD_PATIENT:
      return { ...state, patients: [...state.patients, action.payload] }
    
    case ACTIONS.UPDATE_PATIENT:
      return {
        ...state,
        patients: state.patients.map(patient =>
          patient.id === action.payload.id ? action.payload : patient
        )
      }
    
    case ACTIONS.SET_PRESCRIPTIONS:
      return { ...state, prescriptions: action.payload, loading: false }
    
    case ACTIONS.ADD_PRESCRIPTION:
      return { ...state, prescriptions: [...state.prescriptions, action.payload] }
    
    case ACTIONS.SET_LAB_REPORTS:
      return { ...state, labReports: action.payload, loading: false }
    
    case ACTIONS.ADD_LAB_REPORT:
      return { ...state, labReports: [...state.labReports, action.payload] }
    
    case ACTIONS.SET_APPOINTMENTS:
      return { ...state, appointments: action.payload, loading: false }
    
    case ACTIONS.ADD_APPOINTMENT:
      return { ...state, appointments: [...state.appointments, action.payload] }
    
    case ACTIONS.UPDATE_APPOINTMENT:
      return {
        ...state,
        appointments: state.appointments.map(appointment =>
          appointment.id === action.payload.id ? action.payload : appointment
        )
      }
    
    case ACTIONS.ADD_NOTIFICATION:
      return { ...state, notifications: [...state.notifications, action.payload] }
    
    case ACTIONS.REMOVE_NOTIFICATION:
      return {
        ...state,
        notifications: state.notifications.filter(n => n.id !== action.payload)
      }
    
    case ACTIONS.UPDATE_SYSTEM_STATUS:
      return { ...state, systemStatus: { ...state.systemStatus, ...action.payload } }
    
    default:
      return state
  }
}

// Mock data generator
const generateMockData = () => {
  const patients = [
    {
      id: '1',
      name: 'John Smith',
      age: 45,
      gender: 'Male',
      dateOfBirth: '1978-03-15',
      phone: '+1 (555) 123-4567',
      email: 'john.smith@email.com',
      address: '123 Main St, City, State 12345',
      emergencyContact: 'Jane Smith - +1 (555) 123-4568',
      medicalHistory: ['Hypertension', 'Diabetes Type 2'],
      allergies: ['Penicillin', 'Shellfish'],
      bloodType: 'O+',
      lastVisit: '2024-01-15',
      status: 'active',
      avatar: null,
    },
    {
      id: '2',
      name: 'Emily Davis',
      age: 32,
      gender: 'Female',
      dateOfBirth: '1991-07-22',
      phone: '+1 (555) 234-5678',
      email: 'emily.davis@email.com',
      address: '456 Oak Ave, City, State 12345',
      emergencyContact: 'Robert Davis - +1 (555) 234-5679',
      medicalHistory: ['Asthma'],
      allergies: ['Latex'],
      bloodType: 'A-',
      lastVisit: '2024-01-10',
      status: 'active',
      avatar: null,
    },
    {
      id: '3',
      name: 'Michael Johnson',
      age: 58,
      gender: 'Male',
      dateOfBirth: '1965-11-08',
      phone: '+1 (555) 345-6789',
      email: 'michael.johnson@email.com',
      address: '789 Pine St, City, State 12345',
      emergencyContact: 'Lisa Johnson - +1 (555) 345-6790',
      medicalHistory: ['Heart Disease', 'High Cholesterol'],
      allergies: ['Aspirin'],
      bloodType: 'B+',
      lastVisit: '2024-01-05',
      status: 'active',
      avatar: null,
    },
  ]

  const prescriptions = [
    {
      id: '1',
      patientId: '1',
      patientName: 'John Smith',
      medication: 'Metformin',
      dosage: '500mg',
      frequency: 'Twice daily',
      startDate: '2024-01-01',
      endDate: '2024-04-01',
      prescribedBy: 'Dr. Sarah Johnson',
      status: 'active',
      refills: 3,
    },
    {
      id: '2',
      patientId: '2',
      patientName: 'Emily Davis',
      medication: 'Albuterol Inhaler',
      dosage: '90mcg',
      frequency: 'As needed',
      startDate: '2024-01-10',
      endDate: '2024-07-10',
      prescribedBy: 'Dr. Sarah Johnson',
      status: 'active',
      refills: 5,
    },
  ]

  const labReports = [
    {
      id: '1',
      patientId: '1',
      patientName: 'John Smith',
      testName: 'Complete Blood Count',
      testDate: '2024-01-15',
      results: {
        hemoglobin: '14.2 g/dL',
        hematocrit: '42.1%',
        whiteBloodCells: '7.2 K/μL',
        platelets: '285 K/μL',
      },
      status: 'normal',
      orderedBy: 'Dr. Sarah Johnson',
      labTechnician: 'Dr. Lisa Chen',
    },
    {
      id: '2',
      patientId: '2',
      patientName: 'Emily Davis',
      testName: 'Pulmonary Function Test',
      testDate: '2024-01-10',
      results: {
        fev1: '85% predicted',
        fvc: '92% predicted',
        fev1fvc: '0.78',
      },
      status: 'mild_abnormal',
      orderedBy: 'Dr. Sarah Johnson',
      labTechnician: 'Dr. Mark Wilson',
    },
  ]

  const appointments = [
    {
      id: '1',
      patientId: '1',
      patientName: 'John Smith',
      date: '2024-01-20',
      time: '10:00 AM',
      type: 'Follow-up',
      status: 'scheduled',
      notes: 'Diabetes management follow-up',
      duration: 30,
    },
    {
      id: '2',
      patientId: '2',
      patientName: 'Emily Davis',
      date: '2024-01-22',
      time: '2:00 PM',
      type: 'Consultation',
      status: 'scheduled',
      notes: 'Asthma control assessment',
      duration: 45,
    },
  ]

  return { patients, prescriptions, labReports, appointments }
}

// Provider component
export function HealthProvider({ children }) {
  const [state, dispatch] = useReducer(healthReducer, initialState)

  // Load mock data on mount
  useEffect(() => {
    const loadMockData = () => {
      dispatch({ type: ACTIONS.SET_LOADING, payload: true })
      
      setTimeout(() => {
        const mockData = generateMockData()
        dispatch({ type: ACTIONS.SET_PATIENTS, payload: mockData.patients })
        dispatch({ type: ACTIONS.SET_PRESCRIPTIONS, payload: mockData.prescriptions })
        dispatch({ type: ACTIONS.SET_LAB_REPORTS, payload: mockData.labReports })
        dispatch({ type: ACTIONS.SET_APPOINTMENTS, payload: mockData.appointments })
      }, 1000)
    }

    loadMockData()
  }, [])

  // Actions
  const actions = {
    setLoading: (loading) => dispatch({ type: ACTIONS.SET_LOADING, payload: loading }),
    setError: (error) => dispatch({ type: ACTIONS.SET_ERROR, payload: error }),
    
    // Patient actions
    addPatient: (patient) => dispatch({ type: ACTIONS.ADD_PATIENT, payload: patient }),
    updatePatient: (patient) => dispatch({ type: ACTIONS.UPDATE_PATIENT, payload: patient }),
    
    // Prescription actions
    addPrescription: (prescription) => dispatch({ type: ACTIONS.ADD_PRESCRIPTION, payload: prescription }),
    
    // Lab report actions
    addLabReport: (labReport) => dispatch({ type: ACTIONS.ADD_LAB_REPORT, payload: labReport }),
    
    // Appointment actions
    addAppointment: (appointment) => dispatch({ type: ACTIONS.ADD_APPOINTMENT, payload: appointment }),
    updateAppointment: (appointment) => dispatch({ type: ACTIONS.UPDATE_APPOINTMENT, payload: appointment }),
    
    // Notification actions
    addNotification: (notification) => dispatch({ type: ACTIONS.ADD_NOTIFICATION, payload: notification }),
    removeNotification: (id) => dispatch({ type: ACTIONS.REMOVE_NOTIFICATION, payload: id }),
    
    // System status actions
    updateSystemStatus: (status) => dispatch({ type: ACTIONS.UPDATE_SYSTEM_STATUS, payload: status }),
  }

  const value = {
    ...state,
    ...actions,
  }

  return (
    <HealthContext.Provider value={value}>
      {children}
    </HealthContext.Provider>
  )
}

// Custom hook to use the health context
export function useHealth() {
  const context = useContext(HealthContext)
  if (!context) {
    throw new Error('useHealth must be used within a HealthProvider')
  }
  return context
}
