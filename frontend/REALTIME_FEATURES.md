# Real-Time Dashboard Features

This document describes the real-time data capabilities that have been integrated into all dashboard components of the health records system.

## Overview

All dashboards now support real-time data updates through a WebSocket-based system that provides live information about:

- System statistics and health metrics
- Patient vital signs and monitoring data
- Medication schedules and administration status
- Appointment updates and scheduling changes
- System activities and user actions
- Critical alerts and notifications

## Architecture

### Core Components

1. **RealtimeContext** (`src/context/RealtimeContext.jsx`)
   - Manages WebSocket connections and real-time data state
   - Provides mock WebSocket service for demonstration
   - Handles connection management and reconnection logic
   - Distributes real-time updates to all components

2. **Real-time Hooks** (`src/hooks/useRealtimeData.js`)
   - `useRealtimeSystemStats()` - System performance and user metrics
   - `useRealtimePatientVitals()` - Patient vital signs and health data
   - `useRealtimeActivities()` - Live activity feed with filtering
   - `useRealtimeAlerts()` - Critical alerts and notifications
   - `useRealtimeMedications()` - Medication schedules and status
   - `useRealtimeAppointments()` - Appointment updates
   - `useRealtimeConnection()` - Connection status and quality monitoring

3. **Status Indicator** (`src/components/RealtimeStatusIndicator.jsx`)
   - Visual connection status indicator
   - Shows connection quality (Good/Fair/Poor/Offline)
   - Provides reconnection functionality
   - Animated indicators for live data

## Dashboard-Specific Features

### Admin Dashboard
- **Real-time System Stats**: Live user counts, system uptime, active sessions, and alerts
- **Live Activity Feed**: Real-time system activities, user logins, and system events
- **Connection Monitoring**: Visual indicators of data connection status
- **Auto-refresh**: System health metrics update every 3 seconds

### Doctor Dashboard
- **Patient Monitoring**: Real-time vital signs for assigned patients
- **Critical Patient Alerts**: Automatic notifications for patients with elevated vitals
- **Live Appointment Updates**: Real-time appointment status changes
- **Priority Indicators**: Visual priority levels based on real-time patient data

### Nurse Dashboard
- **Patient Assignment Updates**: Live updates to assigned patient list
- **Vital Signs Monitoring**: Real-time patient vital sign tracking
- **Medication Alerts**: Live medication due/overdue notifications
- **Task Management**: Real-time task completion tracking

### General Dashboard
- **Comprehensive Metrics**: Live patient counts, prescription status, lab reports
- **Activity Timeline**: Real-time activity feed across all system operations
- **Urgent Items**: Live critical alerts and priority notifications
- **System Health**: Real-time system performance indicators

## Real-Time Data Types

### System Statistics
```javascript
{
  totalUsers: number,
  activeUsers: number,
  systemUptime: string,
  activeSessions: number,
  systemAlerts: number,
  timestamp: number
}
```

### Patient Vitals
```javascript
{
  patientName: string,
  vitals: {
    heartRate: number,
    bloodPressure: { systolic: number, diastolic: number },
    temperature: string,
    oxygenSaturation: number,
    respiratoryRate: number
  },
  timestamp: number
}
```

### Medication Updates
```javascript
{
  patientName: string,
  medication: string,
  status: 'due' | 'overdue' | 'administered' | 'scheduled',
  time: string,
  timestamp: number
}
```

### Real-Time Activities
```javascript
{
  id: number,
  type: 'patient' | 'system',
  message: string,
  patient?: string,
  time: string,
  status: 'success' | 'info' | 'warning' | 'error',
  timestamp: number
}
```

### Alerts
```javascript
{
  id: number,
  type: 'critical' | 'warning' | 'info',
  message: string,
  patient?: string,
  priority: 'urgent' | 'high' | 'normal',
  time: string,
  timestamp: number
}
```

## Connection Management

### Connection States
- **Connected**: Full real-time functionality available
- **Connecting**: Establishing connection to data source
- **Fair**: Connection established but with some latency
- **Poor**: Connection unstable, possible data delays
- **Offline**: No connection, using cached/static data

### Auto-Reconnection
- Automatic reconnection attempts when connection is lost
- Progressive backoff strategy for failed connections
- Manual reconnection option available to users
- Graceful fallback to static data when offline

## Visual Indicators

### Status Badges
- **Live** (Green): Real-time data actively updating
- **Offline** (Red): No connection, using static data
- **Connecting** (Yellow): Establishing connection

### Animation Effects
- Pulsing dots indicate active data streaming
- Smooth transitions when data updates
- Visual feedback for connection state changes

## Usage Examples

### Basic Real-Time Hook Usage
```javascript
import { useRealtimeSystemStats } from '../hooks/useRealtimeData'

function MyComponent() {
  const { stats, isConnected, lastUpdated } = useRealtimeSystemStats()
  
  return (
    <div>
      <h2>Active Users: {stats.activeUsers}</h2>
      <p>Status: {isConnected ? 'Live' : 'Offline'}</p>
    </div>
  )
}
```

### Filtered Real-Time Data
```javascript
import { useRealtimeActivities } from '../hooks/useRealtimeData'

function ActivityFeed() {
  const { activities } = useRealtimeActivities({ 
    type: 'patient', 
    limit: 10 
  })
  
  return (
    <div>
      {activities.map(activity => (
        <div key={activity.id}>{activity.message}</div>
      ))}
    </div>
  )
}
```

### Connection Status Monitoring
```javascript
import { useRealtimeConnection } from '../hooks/useRealtimeData'

function ConnectionStatus() {
  const { isConnected, connectionQuality, reconnect } = useRealtimeConnection()
  
  return (
    <div>
      <span>Status: {connectionQuality}</span>
      {!isConnected && (
        <button onClick={reconnect}>Reconnect</button>
      )}
    </div>
  )
}
```

## Configuration

### Update Intervals
- System stats: 3 seconds
- Patient vitals: 5 seconds
- Activities: Real-time as they occur
- Heartbeat: 30 seconds

### Data Retention
- Activities: Last 20 items
- Alerts: Last 10 items
- Medication updates: Last 10 items
- Patient vitals: All active patients

## Future Enhancements

1. **WebSocket Integration**: Replace mock service with actual WebSocket server
2. **Data Persistence**: Add local storage for offline capabilities
3. **Push Notifications**: Browser notifications for critical alerts
4. **Advanced Filtering**: More sophisticated data filtering options
5. **Historical Data**: Time-series data visualization
6. **Performance Optimization**: Data compression and efficient updates

## Troubleshooting

### Common Issues
1. **No Real-Time Updates**: Check connection status indicator
2. **Slow Updates**: Monitor connection quality indicator
3. **Missing Data**: Verify WebSocket service is running
4. **Performance Issues**: Check browser console for errors

### Debug Mode
Enable debug logging by setting `localStorage.debug = 'realtime:*'` in browser console.

## Integration with LangSmith

The real-time system is designed to work seamlessly with LangSmith monitoring [[memory:2880027]], providing:
- Real-time performance metrics
- Live system health monitoring
- Automated alert generation
- Historical data tracking for analysis
