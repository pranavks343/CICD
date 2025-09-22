import React from 'react'
import ReactDOM from 'react-dom/client'

// Error boundary component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('App Error:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      // Fallback to simple app if main app fails
      const FallbackApp = React.lazy(() => import('./FallbackApp.jsx'))
      return (
        <React.Suspense fallback={
          <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            color: 'white',
            fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif'
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{
                width: '40px',
                height: '40px',
                border: '4px solid rgba(255,255,255,0.3)',
                borderTop: '4px solid white',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite',
                margin: '0 auto 20px'
              }} />
              <p>Loading HealthVault Pro...</p>
              <style dangerouslySetInnerHTML={{
                __html: `
                  @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                  }
                `
              }} />
            </div>
          </div>
        }>
          <FallbackApp />
        </React.Suspense>
      )
    }

    return this.props.children
  }
}

// Try to load the full app
async function loadApp() {
  try {
    const App = (await import('./App.jsx')).default
    await import('./index.css')
    
    ReactDOM.createRoot(document.getElementById('root')).render(
      <React.StrictMode>
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      </React.StrictMode>,
    )
  } catch (error) {
    console.error('Failed to load main app, using fallback:', error)
    // Load fallback app
    const FallbackApp = (await import('./FallbackApp.jsx')).default
    
    ReactDOM.createRoot(document.getElementById('root')).render(
      <React.StrictMode>
        <FallbackApp />
      </React.StrictMode>,
    )
  }
}

loadApp()
