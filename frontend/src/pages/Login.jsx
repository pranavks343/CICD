import React, { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { 
  Heart, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  User, 
  Shield,
  ArrowRight,
  AlertCircle
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  
  const { login, isLoading, error, clearError } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  
  const from = location.state?.from?.pathname || '/home'

  // Clear errors when component mounts
  useEffect(() => {
    clearError()
  }, [clearError])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    clearError()
    
    const result = await login(formData.email, formData.password)
    
    if (result.success) {
      navigate(from, { replace: true })
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-medical-50 via-white to-health-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full space-y-6">
        {/* Logo and Header */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-medical-500 to-medical-600 rounded-2xl shadow-medical mb-6">
            <Heart className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold font-display text-medical-800 mb-2">
            Welcome Back
          </h1>
          <p className="text-medical-600">
            Sign in to your HealthVault account
          </p>
        </div>

        {/* Login Form */}
        <div className="card card-medical">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Error Message */}
            {error && (
              <div className="flex items-center space-x-2 p-4 bg-emergency-50 border border-emergency-200 rounded-xl">
                <AlertCircle className="h-5 w-5 text-emergency-600 flex-shrink-0" />
                <p className="text-sm text-emergency-700">{error}</p>
              </div>
            )}

            {/* Email Field */}
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-medical-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="input input-medical pl-10"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="form-group">
              <label className="form-label">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-medical-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="input input-medical pl-10 pr-10"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-medical-400 hover:text-medical-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 text-medical-600 bg-white border-medical-300 rounded focus:ring-medical-500 focus:ring-2"
                />
                <span className="text-sm text-neutral-600">Remember me</span>
              </label>
              <Link
                to="/forgot-password"
                className="text-sm text-medical-600 hover:text-medical-700 font-medium transition-colors"
              >
                Forgot password?
              </Link>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="btn btn-medical w-full flex items-center justify-center space-x-2"
            >
              {isLoading ? (
                <div className="loading-spinner h-5 w-5"></div>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 p-4 bg-medical-50 rounded-xl border border-medical-200">
            <h3 className="text-sm font-semibold text-medical-800 mb-3">Try Different Roles:</h3>
            <div className="grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => {
                  setFormData({
                    email: 'doctor@healthvault.com',
                    password: 'password123'
                  })
                }}
                className="flex items-center justify-between p-2 bg-white rounded-lg border border-medical-200 hover:border-medical-300 transition-colors text-left"
              >
                <div>
                  <p className="text-sm font-medium text-medical-800">👨‍⚕️ Doctor Login</p>
                  <p className="text-xs text-medical-600">Full medical access & prescriptions</p>
                </div>
                <div className="text-xs text-medical-500">
                  Click to fill
                </div>
              </button>
              
              <button
                type="button"
                onClick={() => {
                  setFormData({
                    email: 'nurse@healthvault.com',
                    password: 'password123'
                  })
                }}
                className="flex items-center justify-between p-2 bg-white rounded-lg border border-health-200 hover:border-health-300 transition-colors text-left"
              >
                <div>
                  <p className="text-sm font-medium text-health-800">👩‍⚕️ Nurse Login</p>
                  <p className="text-xs text-health-600">Patient care & vital monitoring</p>
                </div>
                <div className="text-xs text-health-500">
                  Click to fill
                </div>
              </button>
              
              <button
                type="button"
                onClick={() => {
                  setFormData({
                    email: 'admin@healthvault.com',
                    password: 'password123'
                  })
                }}
                className="flex items-center justify-between p-2 bg-white rounded-lg border border-warning-200 hover:border-warning-300 transition-colors text-left"
              >
                <div>
                  <p className="text-sm font-medium text-warning-800">⚙️ Admin Login</p>
                  <p className="text-xs text-warning-600">System management & analytics</p>
                </div>
                <div className="text-xs text-warning-500">
                  Click to fill
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Register Link */}
        <div className="text-center mt-6">
          <p className="text-neutral-600">
            Don't have an account?{' '}
            <Link
              to="/register"
              className="text-medical-600 hover:text-medical-700 font-semibold transition-colors"
            >
              Create one here
            </Link>
          </p>
        </div>

        {/* Security Notice */}
        <div className="mt-8 flex items-center justify-center space-x-2 text-xs text-neutral-500">
          <Shield className="h-4 w-4" />
          <span>Your data is protected with enterprise-grade security</span>
        </div>
      </div>
    </div>
  )
}

export default Login
