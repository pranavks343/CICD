import React from 'react'
import { Wifi, WifiOff, AlertTriangle, CheckCircle } from 'lucide-react'
import { useRealtimeConnection } from '../hooks/useRealtimeData'

function RealtimeStatusIndicator({ showDetails = false, className = '' }) {
  const { isConnected, connectionQuality, lastHeartbeat, reconnect } = useRealtimeConnection()

  const getStatusIcon = () => {
    if (!isConnected) return WifiOff
    if (connectionQuality === 'poor') return AlertTriangle
    return Wifi
  }

  const getStatusColor = () => {
    if (!isConnected) return 'text-red-500'
    switch (connectionQuality) {
      case 'good': return 'text-green-500'
      case 'fair': return 'text-yellow-500'
      case 'poor': return 'text-orange-500'
      default: return 'text-gray-500'
    }
  }

  const getStatusText = () => {
    if (!isConnected) return 'Offline'
    switch (connectionQuality) {
      case 'good': return 'Live'
      case 'fair': return 'Fair'
      case 'poor': return 'Poor'
      default: return 'Connecting'
    }
  }

  const StatusIcon = getStatusIcon()

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <div className="flex items-center space-x-1">
        <StatusIcon className={`h-4 w-4 ${getStatusColor()}`} />
        <span className={`text-sm font-medium ${getStatusColor()}`}>
          {getStatusText()}
        </span>
        {isConnected && connectionQuality === 'good' && (
          <div className="flex space-x-1">
            <div className="w-1 h-1 bg-green-500 rounded-full animate-pulse"></div>
            <div className="w-1 h-1 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-1 h-1 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
          </div>
        )}
      </div>

      {showDetails && (
        <div className="text-xs text-gray-500">
          {lastHeartbeat && (
            <span>
              Last sync: {new Date(lastHeartbeat).toLocaleTimeString()}
            </span>
          )}
        </div>
      )}

      {!isConnected && (
        <button
          onClick={reconnect}
          className="text-xs text-blue-600 hover:text-blue-800 underline ml-2"
        >
          Reconnect
        </button>
      )}
    </div>
  )
}

export default RealtimeStatusIndicator
