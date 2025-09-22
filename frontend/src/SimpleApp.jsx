import React from 'react'

function SimpleApp() {
  return (
    <div style={{
      padding: '20px',
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#f0f9ff',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '40px',
        borderRadius: '20px',
        boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
        textAlign: 'center',
        maxWidth: '500px',
        width: '100%'
      }}>
        <h1 style={{ 
          color: '#1e40af', 
          marginBottom: '20px',
          fontSize: '2.5rem'
        }}>
          🏥 HealthVault Pro
        </h1>
        
        <p style={{ 
          color: '#64748b', 
          marginBottom: '30px',
          fontSize: '1.1rem'
        }}>
          React Application is Working!
        </p>
        
        <div style={{
          backgroundColor: '#dcfce7',
          border: '2px solid #16a34a',
          borderRadius: '10px',
          padding: '20px',
          marginBottom: '20px'
        }}>
          <h3 style={{ color: '#15803d', margin: '0 0 10px 0' }}>✅ System Status</h3>
          <p style={{ color: '#166534', margin: 0 }}>
            Server: Running ✓<br/>
            React: Loaded ✓<br/>
            Components: Working ✓
          </p>
        </div>

        <button 
          onClick={() => alert('Button clicked! React events are working.')}
          style={{
            backgroundColor: '#3b82f6',
            color: 'white',
            border: 'none',
            padding: '12px 24px',
            borderRadius: '8px',
            fontSize: '1rem',
            cursor: 'pointer',
            marginRight: '10px'
          }}
        >
          Test Button
        </button>

        <button 
          onClick={() => window.location.href = '/login'}
          style={{
            backgroundColor: '#059669',
            color: 'white',
            border: 'none',
            padding: '12px 24px',
            borderRadius: '8px',
            fontSize: '1rem',
            cursor: 'pointer'
          }}
        >
          Go to Login
        </button>

        <div style={{
          marginTop: '30px',
          padding: '15px',
          backgroundColor: '#fef3c7',
          borderRadius: '8px',
          fontSize: '0.9rem',
          color: '#92400e'
        }}>
          <strong>Next Steps:</strong><br/>
          1. If you see this page, React is working<br/>
          2. Click "Go to Login" to access the full app<br/>
          3. If this doesn't show, check browser console (F12)
        </div>
      </div>
    </div>
  )
}

export default SimpleApp