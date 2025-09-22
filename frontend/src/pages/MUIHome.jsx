import React from 'react'
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Avatar,
  Chip,
  Button,
  Paper,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  useTheme,
} from '@mui/material'
import {
  LocalHospital,
  People,
  Medication,
  Description,
  CalendarToday,
  Add,
  TrendingUp,
  Warning,
  CheckCircle,
  Schedule,
  Assignment,
  Notifications,
  Security,
  Database,
} from '@mui/icons-material'
import { useAuth } from '../context/AuthContext'

function MUIHome() {
  const theme = useTheme()
  const { user } = useAuth()
  
  // Mock data for now
  const patients = []
  const prescriptions = []
  const labReports = []
  const appointments = []
  const loading = false

  const quickStats = [
    {
      name: 'Total Patients',
      value: patients.length,
      icon: People,
      color: 'success',
      change: '+5%',
      changeColor: 'success',
    },
    {
      name: 'Active Prescriptions',
      value: prescriptions.length,
      icon: Medication,
      color: 'warning',
      change: '+12%',
      changeColor: 'success',
    },
    {
      name: 'Lab Reports',
      value: labReports.length,
      icon: Description,
      color: 'primary',
      change: '+8%',
      changeColor: 'success',
    },
    {
      name: "Today's Appointments",
      value: appointments.filter(apt => apt.date === new Date().toISOString().split('T')[0]).length,
      icon: CalendarToday,
      color: 'info',
      change: '+3',
      changeColor: 'success',
    },
  ]

  const recentActivities = [
    {
      id: 1,
      type: 'appointment',
      title: 'Appointment Completed',
      patient: 'John Smith',
      time: '2 minutes ago',
      status: 'completed',
      icon: CheckCircle,
      color: 'success',
    },
    {
      id: 2,
      type: 'prescription',
      title: 'New Prescription Added',
      patient: 'Emily Davis',
      time: '15 minutes ago',
      status: 'active',
      icon: Medication,
      color: 'primary',
    },
    {
      id: 3,
      type: 'lab',
      title: 'Lab Results Available',
      patient: 'Michael Johnson',
      time: '1 hour ago',
      status: 'ready',
      icon: Description,
      color: 'info',
    },
    {
      id: 4,
      type: 'appointment',
      title: 'Appointment Scheduled',
      patient: 'Sarah Wilson',
      time: '2 hours ago',
      status: 'scheduled',
      icon: Schedule,
      color: 'warning',
    },
  ]

  const urgentItems = [
    {
      id: 1,
      type: 'critical',
      title: 'Critical Lab Results',
      patient: 'Michael Johnson',
      time: '30 minutes ago',
      icon: Warning,
      color: 'error',
    },
    {
      id: 2,
      type: 'warning',
      title: 'Prescription Expiring',
      patient: 'John Smith',
      time: '1 hour ago',
      icon: Medication,
      color: 'warning',
    },
    {
      id: 3,
      type: 'info',
      title: 'Follow-up Required',
      patient: 'Emily Davis',
      time: '2 hours ago',
      icon: Assignment,
      color: 'info',
    },
  ]

  const quickActions = [
    {
      title: 'Add Patient',
      icon: People,
      color: 'success',
      action: () => console.log('Add Patient'),
    },
    {
      title: 'New Prescription',
      icon: Medication,
      color: 'primary',
      action: () => console.log('New Prescription'),
    },
    {
      title: 'Schedule Appointment',
      icon: CalendarToday,
      color: 'info',
      action: () => console.log('Schedule Appointment'),
    },
    {
      title: 'Lab Report',
      icon: Description,
      color: 'warning',
      action: () => console.log('Lab Report'),
    },
  ]

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <Typography>Loading...</Typography>
      </Box>
    )
  }

  return (
    <Box sx={{ p: 3 }}>
      {/* Welcome Header */}
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Avatar
          sx={{
            width: 80,
            height: 80,
            bgcolor: 'primary.main',
            mx: 'auto',
            mb: 2,
            boxShadow: 3,
          }}
        >
          <LocalHospital sx={{ fontSize: 40 }} />
        </Avatar>
        <Typography variant="h3" fontWeight={700} color="primary" gutterBottom>
          Welcome back, {user?.name || 'User'}!
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Here's what's happening in your HealthVault system today
        </Typography>
      </Box>

      {/* Quick Stats */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {quickStats.map((stat) => {
          const Icon = stat.icon
          return (
            <Grid item xs={12} sm={6} lg={3} key={stat.name}>
              <Card
                sx={{
                  height: '100%',
                  background: `linear-gradient(135deg, ${theme.palette[stat.color]['50']} 0%, ${theme.palette[stat.color]['100']} 100%)`,
                  border: 1,
                  borderColor: `${stat.color}.200`,
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 4,
                  },
                  transition: 'all 0.3s ease-in-out',
                }}
              >
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        {stat.name}
                      </Typography>
                      <Typography variant="h3" fontWeight={700} color="text.primary">
                        {stat.value}
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                        <TrendingUp sx={{ fontSize: 16, color: `${stat.changeColor}.main`, mr: 0.5 }} />
                        <Typography variant="body2" color={`${stat.changeColor}.main`} fontWeight={600}>
                          {stat.change} from last month
                        </Typography>
                      </Box>
                    </Box>
                    <Avatar
                      sx={{
                        width: 56,
                        height: 56,
                        bgcolor: `${stat.color}.main`,
                        boxShadow: 2,
                      }}
                    >
                      <Icon sx={{ fontSize: 28 }} />
                    </Avatar>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          )
        })}
      </Grid>

      {/* Main Content Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Recent Activities */}
        <Grid item xs={12} lg={8}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h5" fontWeight={600} color="primary">
                  Recent Activities
                </Typography>
                <Button variant="outlined" size="small">
                  View All
                </Button>
              </Box>
              
              <List>
                {recentActivities.map((activity) => {
                  const Icon = activity.icon
                  return (
                    <ListItem
                      key={activity.id}
                      sx={{
                        mb: 1,
                        borderRadius: 2,
                        backgroundColor: `${activity.color}.50`,
                        border: 1,
                        borderColor: `${activity.color}.200`,
                        '&:hover': {
                          backgroundColor: `${activity.color}.100`,
                        },
                      }}
                    >
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: `${activity.color}.main` }}>
                          <Icon />
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={activity.patient}
                        secondary={activity.title}
                      />
                      <ListItemSecondaryAction>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Chip
                            label={activity.status}
                            color={activity.color}
                            size="small"
                            variant="outlined"
                          />
                          <Typography variant="caption" color="text.secondary">
                            {activity.time}
                          </Typography>
                        </Box>
                      </ListItemSecondaryAction>
                    </ListItem>
                  )
                })}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Urgent Items */}
        <Grid item xs={12} lg={4}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h5" fontWeight={600} color="primary">
                  Urgent Items
                </Typography>
                <Chip
                  label={urgentItems.length}
                  color="error"
                  size="small"
                />
              </Box>
              
              <List>
                {urgentItems.map((item) => {
                  const Icon = item.icon
                  return (
                    <ListItem
                      key={item.id}
                      sx={{
                        mb: 1,
                        borderRadius: 2,
                        backgroundColor: `${item.color}.50`,
                        border: 1,
                        borderColor: `${item.color}.200`,
                        '&:hover': {
                          backgroundColor: `${item.color}.100`,
                        },
                      }}
                    >
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: `${item.color}.main` }}>
                          <Icon />
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={item.title}
                        secondary={
                          <Box>
                            <Typography variant="body2" color="text.primary">
                              {item.patient}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {item.time}
                            </Typography>
                          </Box>
                        }
                      />
                    </ListItem>
                  )
                })}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Quick Actions */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {quickActions.map((action) => {
          const Icon = action.icon
          return (
            <Grid item xs={12} sm={6} lg={3} key={action.title}>
              <Card
                sx={{
                  height: '100%',
                  textAlign: 'center',
                  background: `linear-gradient(135deg, ${theme.palette[action.color]['50']} 0%, ${theme.palette[action.color]['100']} 100%)`,
                  border: 1,
                  borderColor: `${action.color}.200`,
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 4,
                  },
                  transition: 'all 0.3s ease-in-out',
                }}
              >
                <CardContent>
                  <Avatar
                    sx={{
                      width: 64,
                      height: 64,
                      bgcolor: `${action.color}.main`,
                      mx: 'auto',
                      mb: 2,
                      boxShadow: 2,
                    }}
                  >
                    <Icon sx={{ fontSize: 32 }} />
                  </Avatar>
                  <Typography variant="h6" fontWeight={600} gutterBottom>
                    {action.title}
                  </Typography>
                  <Button
                    variant="contained"
                    color={action.color}
                    fullWidth
                    onClick={action.action}
                    startIcon={<Add />}
                  >
                    {action.title}
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          )
        })}
      </Grid>

      {/* System Status */}
      <Card>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
            <Typography variant="h5" fontWeight={600} color="primary">
              System Status
            </Typography>
            <Chip
              label="All Systems Operational"
              color="success"
              variant="outlined"
            />
          </Box>
          
          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <Paper
                sx={{
                  p: 3,
                  textAlign: 'center',
                  background: 'linear-gradient(135deg, #e8f5e8 0%, #f0f9ff 100%)',
                  border: 1,
                  borderColor: 'success.200',
                }}
              >
                <Avatar sx={{ bgcolor: 'success.main', mx: 'auto', mb: 2 }}>
                  <Database />
                </Avatar>
                <Typography variant="h6" fontWeight={600} gutterBottom>
                  Database
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Connected & Secure
                </Typography>
              </Paper>
            </Grid>
            
            <Grid item xs={12} md={4}>
              <Paper
                sx={{
                  p: 3,
                  textAlign: 'center',
                  background: 'linear-gradient(135deg, #e3f2fd 0%, #f0f9ff 100%)',
                  border: 1,
                  borderColor: 'primary.200',
                }}
              >
                <Avatar sx={{ bgcolor: 'primary.main', mx: 'auto', mb: 2 }}>
                  <Security />
                </Avatar>
                <Typography variant="h6" fontWeight={600} gutterBottom>
                  Security
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  HIPAA Compliant
                </Typography>
              </Paper>
            </Grid>
            
            <Grid item xs={12} md={4}>
              <Paper
                sx={{
                  p: 3,
                  textAlign: 'center',
                  background: 'linear-gradient(135deg, #e8f5e8 0%, #f0f9ff 100%)',
                  border: 1,
                  borderColor: 'success.200',
                }}
              >
                <Avatar sx={{ bgcolor: 'success.main', mx: 'auto', mb: 2 }}>
                  <Notifications />
                </Avatar>
                <Typography variant="h6" fontWeight={600} gutterBottom>
                  Notifications
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Active & Monitored
                </Typography>
              </Paper>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  )
}

export default MUIHome