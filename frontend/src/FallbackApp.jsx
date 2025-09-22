import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import SimpleLogin from './components/SimpleLogin'

function FallbackApp() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<SimpleLogin />} />
        <Route path="/register" element={
          <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            color: 'white',
            fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif'
          }}>
            <div style={{
              background: 'rgba(255,255,255,0.1)',
              padding: '2rem',
              borderRadius: '20px',
              backdropFilter: 'blur(10px)',
              textAlign: 'center'
            }}>
              <h1>📝 Registration Page</h1>
              <p>Registration functionality coming soon!</p>
              <button
                onClick={() => window.location.href = '/login'}
                style={{
                  padding: '12px 24px',
                  background: 'rgba(255,255,255,0.2)',
                  color: 'white',
                  border: '1px solid rgba(255,255,255,0.3)',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  marginTop: '20px'
                }}
              >
                Back to Login
              </button>
            </div>
          </div>
        } />
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  )
}

export default FallbackApp
