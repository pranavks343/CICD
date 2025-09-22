import React from 'react'

function DebugApp() {
  console.log('DebugApp is rendering!')
  
  return (
    <div style={{ 
      padding: '20px', 
      backgroundColor: 'red', 
      color: 'white',
      fontSize: '24px',
      minHeight: '100vh'
    }}>
      <h1>DEBUG APP IS WORKING!</h1>
      <p>If you see this red screen, React is working!</p>
      <p>Current time: {new Date().toLocaleTimeString()}</p>
      <button 
        onClick={() => alert('Button works!')}
        style={{
          padding: '10px 20px',
          fontSize: '16px',
          backgroundColor: 'white',
          color: 'black',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        Test Button
      </button>
    </div>
  )
}

export default DebugApp
