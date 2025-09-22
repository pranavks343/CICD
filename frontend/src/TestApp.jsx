import React from 'react'

function TestApp() {
  return (
    <div style={{ padding: '20px', backgroundColor: 'lightblue' }}>
      <h1>BASIC TEST APP</h1>
      <p>If you see this, React is working!</p>
      <button onClick={() => alert('Button clicked!')}>
        Click me
      </button>
    </div>
  )
}

export default TestApp
