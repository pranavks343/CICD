import React, { createContext, useContext, useReducer, useEffect, useCallback, useMemo } from 'react'
import { authAPI, checkBackendHealth } from '../services/api'

const AuthContext = createContext()

// Initial state
const initialState = {
  user: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,
  backendConnected: false,
}

// Action types
const AUTH_ACTIONS = {
  LOGIN_START: 'LOGIN_START',
  LOGIN_SUCCESS: 'LOGIN_SUCCESS',
  LOGIN_FAILURE: 'LOGIN_FAILURE',
  REGISTER_START: 'REGISTER_START',
  REGISTER_SUCCESS: 'REGISTER_SUCCESS',
  REGISTER_FAILURE: 'REGISTER_FAILURE',
  LOGOUT: 'LOGOUT',
  CLEAR_ERROR: 'CLEAR_ERROR',
  SET_LOADING: 'SET_LOADING',
  SET_BACKEND_STATUS: 'SET_BACKEND_STATUS',
}

// Reducer
function authReducer(state, action) {
  switch (action.type) {
    case AUTH_ACTIONS.LOGIN_START:
    case AUTH_ACTIONS.REGISTER_START:
      return {
        ...state,
        isLoading: true,
        error: null,
      }
    
    case AUTH_ACTIONS.LOGIN_SUCCESS:
    case AUTH_ACTIONS.REGISTER_SUCCESS:
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      }
    
    case AUTH_ACTIONS.LOGIN_FAILURE:
    case AUTH_ACTIONS.REGISTER_FAILURE:
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: action.payload,
      }
    
    case AUTH_ACTIONS.LOGOUT:
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
      }
    
    case AUTH_ACTIONS.CLEAR_ERROR:
      return {
        ...state,
        error: null,
      }
    
    case AUTH_ACTIONS.SET_LOADING:
      return {
        ...state,
        isLoading: action.payload,
      }
    
    case AUTH_ACTIONS.SET_BACKEND_STATUS:
      return {
        ...state,
        backendConnected: action.payload,
      }
    
    default:
      return state
  }
}

// Mock users database (fallback when backend is not available)
const mockUsers = [
  {
    id: '1',
    email: 'doctor@healthvault.com',
    password: 'password123',
    name: 'Dr. Sarah Johnson',
    role: 'doctor',
    department: 'Internal Medicine',
  },
  {
    id: '2',
    email: 'nurse@healthvault.com',
    password: 'password123',
    name: 'Nurse Emily Davis',
    role: 'nurse',
    department: 'Emergency Care',
  },
  {
    id: '3',
    email: 'admin@healthvault.com',
    password: 'password123',
    name: 'Admin Michael Smith',
    role: 'admin',
    department: 'Administration',
  },
]

// Provider component
export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState)

  // Check for existing session and backend health on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Check backend health
        const backendHealthy = await checkBackendHealth()
        dispatch({ type: AUTH_ACTIONS.SET_BACKEND_STATUS, payload: backendHealthy })
        
        setTimeout(() => {
          const savedUser = localStorage.getItem('healthvault_user')
          if (savedUser) {
            try {
              const user = JSON.parse(savedUser)
              dispatch({ type: AUTH_ACTIONS.LOGIN_SUCCESS, payload: user })
            } catch (error) {
              localStorage.removeItem('healthvault_user')
              dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: false })
            }
          } else {
            dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: false })
          }
        }, 100)
      } catch (error) {
        console.error('Error checking backend health:', error)
        dispatch({ type: AUTH_ACTIONS.SET_BACKEND_STATUS, payload: false })
        dispatch({ type: AUTH_ACTIONS.SET_LOADING, payload: false })
      }
    }

    checkAuth()
  }, [])

  // Login function
  const login = useCallback(async (email, password) => {
    dispatch({ type: AUTH_ACTIONS.LOGIN_START })
    
    const isNetworkError = (err) => {
      const msg = (err && err.message) || ''
      return err?.name === 'TypeError' || /Network|Failed to fetch|fetch failed|CORS/i.test(msg)
    }

    try {
      // Always try backend first
      const response = await authAPI.login(email, password)
      
      if (response.success) {
        localStorage.setItem('healthvault_user', JSON.stringify(response.user))
        dispatch({ type: AUTH_ACTIONS.LOGIN_SUCCESS, payload: response.user })
        return { success: true }
      } else {
        dispatch({ type: AUTH_ACTIONS.LOGIN_FAILURE, payload: response.message })
        return { success: false, error: response.message }
      }
    } catch (error) {
      // Fallback to mock only on true network failure
      if (isNetworkError(error)) {
        await new Promise(resolve => setTimeout(resolve, 500))
        const user = mockUsers.find(u => u.email === email && u.password === password)
        if (user) {
          const { password: _, ...userWithoutPassword } = user
          localStorage.setItem('healthvault_user', JSON.stringify(userWithoutPassword))
          dispatch({ type: AUTH_ACTIONS.LOGIN_SUCCESS, payload: userWithoutPassword })
          return { success: true }
        }
      }
      const errorMessage = error.message || 'Login failed. Please try again.'
      dispatch({ type: AUTH_ACTIONS.LOGIN_FAILURE, payload: errorMessage })
      return { success: false, error: errorMessage }
    }
  }, [])

  // Register function
  const register = useCallback(async (userData) => {
    dispatch({ type: AUTH_ACTIONS.REGISTER_START })
    
    const isNetworkError = (err) => {
      const msg = (err && err.message) || ''
      return err?.name === 'TypeError' || /Network|Failed to fetch|fetch failed|CORS/i.test(msg)
    }

    try {
      // Always try backend first
      const response = await authAPI.register(userData)
      
      if (response.success) {
        localStorage.setItem('healthvault_user', JSON.stringify(response.user))
        dispatch({ type: AUTH_ACTIONS.REGISTER_SUCCESS, payload: response.user })
        return { success: true }
      } else {
        dispatch({ type: AUTH_ACTIONS.REGISTER_FAILURE, payload: response.message })
        return { success: false, error: response.message }
      }
    } catch (error) {
      // Fallback to mock only on true network failure
      if (isNetworkError(error)) {
        await new Promise(resolve => setTimeout(resolve, 800))
        const existingUser = mockUsers.find(u => u.email === userData.email)
        if (existingUser) {
          const errMsg = 'User with this email already exists'
          dispatch({ type: AUTH_ACTIONS.REGISTER_FAILURE, payload: errMsg })
          return { success: false, error: errMsg }
        }
        const newUser = { id: (mockUsers.length + 1).toString(), ...userData }
        mockUsers.push(newUser)
        const { password: _, ...userWithoutPassword } = newUser
        localStorage.setItem('healthvault_user', JSON.stringify(userWithoutPassword))
        dispatch({ type: AUTH_ACTIONS.REGISTER_SUCCESS, payload: userWithoutPassword })
        return { success: true }
      }
      const errorMessage = error.message || 'Registration failed. Please try again.'
      dispatch({ type: AUTH_ACTIONS.REGISTER_FAILURE, payload: errorMessage })
      return { success: false, error: errorMessage }
    }
  }, [])

  // Logout function
  const logout = useCallback(() => {
    localStorage.removeItem('healthvault_user')
    dispatch({ type: AUTH_ACTIONS.LOGOUT })
  }, [])

  // Clear error function
  const clearError = useCallback(() => {
    dispatch({ type: AUTH_ACTIONS.CLEAR_ERROR })
  }, [])

  // Role checking function
  const hasRole = useCallback((role) => {
    if (!state.user) return false
    return state.user.role === role
  }, [state.user])

  const value = useMemo(() => ({
    ...state,
    login,
    register,
    logout,
    clearError,
    hasRole,
  }), [state, login, register, logout, clearError, hasRole])

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

// Custom hook to use the auth context
export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}