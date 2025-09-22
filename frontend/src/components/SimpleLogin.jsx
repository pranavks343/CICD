import React, { useState } from 'react'

function SimpleLogin() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Simple role-based redirect for demo
    const roleRoutes = {
      'doctor@healthvault.com': '/doctor-dashboard',
      'nurse@healthvault.com': '/nurse-dashboard', 
      'admin@healthvault.com': '/admin-dashboard'
    }
    
    const redirectTo = roleRoutes[formData.email] || '/home'
    
    alert(`Login successful! Redirecting to ${redirectTo}`)
    
    // Simulate login and redirect
    setTimeout(() => {
      window.location.href = redirectTo
    }, 1000)
  }

  const fillDemo = (role) => {
    const demoAccounts = {
      doctor: { email: 'doctor@healthvault.com', password: 'password123' },
      nurse: { email: 'nurse@healthvault.com', password: 'password123' },
      admin: { email: 'admin@healthvault.com', password: 'password123' }
    }
    setFormData(demoAccounts[role])
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif'
    }}>
      <div style={{
        background: 'rgba(255, 255, 255, 0.9)',
        backdropFilter: 'blur(10px)',
        borderRadius: '20px',
        padding: '40px',
        width: '100%',
        maxWidth: '400px',
        boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <h1 style={{
            fontSize: '2.5rem',
            marginBottom: '10px',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            🏥 HealthVault Pro
          </h1>
          <p style={{ color: '#666', fontSize: '1.1rem' }}>
            Simple Login Interface
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ marginBottom: '30px' }}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              fontWeight: '600',
              color: '#333'
            }}>
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              style={{
                width: '100%',
                padding: '12px 16px',
                border: '2px solid #e1e5e9',
                borderRadius: '10px',
                fontSize: '16px',
                transition: 'border-color 0.3s',
                outline: 'none',
                boxSizing: 'border-box'
              }}
            />
          </div>

          <div style={{ marginBottom: '25px' }}>
            <label style={{
              display: 'block',
              marginBottom: '8px',
              fontWeight: '600',
              color: '#333'
            }}>
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              style={{
                width: '100%',
                padding: '12px 16px',
                border: '2px solid #e1e5e9',
                borderRadius: '10px',
                fontSize: '16px',
                transition: 'border-color 0.3s',
                outline: 'none',
                boxSizing: 'border-box'
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              width: '100%',
              padding: '14px',
              background: 'linear-gradient(135deg, #667eea, #764ba2)',
              color: 'white',
              border: 'none',
              borderRadius: '10px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'transform 0.2s',
              outline: 'none'
            }}
            onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
            onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
          >
            Sign In
          </button>
        </form>

        <div style={{
          background: '#f8f9fa',
          padding: '20px',
          borderRadius: '12px',
          border: '1px solid #e9ecef'
        }}>
          <h3 style={{
            margin: '0 0 15px 0',
            fontSize: '1rem',
            color: '#495057'
          }}>
            🚀 Try Demo Accounts
          </h3>
          
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => fillDemo('doctor')}
              style={{
                padding: '8px 12px',
                background: '#e3f2fd',
                color: '#1565c0',
                border: '1px solid #bbdefb',
                borderRadius: '6px',
                fontSize: '14px',
                cursor: 'pointer',
                fontWeight: '500'
              }}
            >
              👨‍⚕️ Doctor
            </button>
            
            <button
              type="button"
              onClick={() => fillDemo('nurse')}
              style={{
                padding: '8px 12px',
                background: '#e8f5e8',
                color: '#2e7d32',
                border: '1px solid #c8e6c9',
                borderRadius: '6px',
                fontSize: '14px',
                cursor: 'pointer',
                fontWeight: '500'
              }}
            >
              👩‍⚕️ Nurse
            </button>
            
            <button
              type="button"
              onClick={() => fillDemo('admin')}
              style={{
                padding: '8px 12px',
                background: '#f3e5f5',
                color: '#7b1fa2',
                border: '1px solid #e1bee7',
                borderRadius: '6px',
                fontSize: '14px',
                cursor: 'pointer',
                fontWeight: '500'
              }}
            >
              ⚙️ Admin
            </button>
          </div>
        </div>

        <div style={{
          textAlign: 'center',
          marginTop: '20px',
          fontSize: '14px',
          color: '#666'
        }}>
          <p>
            Don't have an account?{' '}
            <a href="/register" style={{ color: '#667eea', textDecoration: 'none' }}>
              Create one here
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}

export default SimpleLogin
