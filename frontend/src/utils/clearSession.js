// Utility to clear all stored session data
export const clearAllSessionData = () => {
  try {
    // Clear localStorage
    localStorage.removeItem('healthvault_user')
    
    // Clear any other stored data
    const keys = Object.keys(localStorage)
    keys.forEach(key => {
      if (key.startsWith('healthvault_') || key.includes('auth') || key.includes('user')) {
        localStorage.removeItem(key)
      }
    })
    
    // Clear sessionStorage
    sessionStorage.clear()
    
    console.log('✅ All session data cleared. App will start fresh.')
    
    // Force page reload to ensure clean state
    window.location.href = '/login'
  } catch (error) {
    console.error('Error clearing session data:', error)
  }
}

// Auto-clear function for development
export const autoStartFresh = () => {
  // Only in development mode
  if (process.env.NODE_ENV === 'development') {
    console.log('🔄 Development mode: Starting with fresh session')
    clearAllSessionData()
  }
}

export default { clearAllSessionData, autoStartFresh }
