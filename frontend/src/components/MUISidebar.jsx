import React from 'react'
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Box,
  Avatar,
  Chip,
  Divider,
  useTheme,
  useMediaQuery,
} from '@mui/material'
import {
  Home,
  BarChart3,
  People,
  Medication,
  Description,
  CalendarToday,
  Settings,
  LocalHospital,
  Assignment,
  Schedule,
  TrendingUp,
} from '@mui/icons-material'
import { Link, useLocation } from 'react-router-dom'

const drawerWidth = 280

function MUISidebar({ isOpen, onClose }) {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'))
  const location = useLocation()
  
  // Mock data for now
  const patients = []
  const appointments = []
  const prescriptions = []
  const labReports = []

  const navigation = [
    { name: 'Home', href: '/home', icon: Home },
    { name: 'Dashboard', href: '/dashboard', icon: BarChart3 },
    { name: 'Patient Records', href: '/patients', icon: People },
    { name: 'Prescriptions', href: '/prescriptions', icon: Medication },
    { name: 'Lab Reports', href: '/lab-reports', icon: Description },
    { name: 'Appointments', href: '/appointments', icon: CalendarToday },
    { name: 'Settings', href: '/settings', icon: Settings },
  ]

  const quickStats = [
    {
      label: 'Active Patients',
      value: patients.length,
      icon: LocalHospital,
      color: 'success',
    },
    {
      label: "Today's Appointments",
      value: appointments.filter(apt => apt.date === new Date().toISOString().split('T')[0]).length,
      icon: Schedule,
      color: 'primary',
    },
    {
      label: 'Pending Reports',
      value: labReports.filter(report => report.status === 'pending').length,
      icon: Assignment,
      color: 'warning',
    },
  ]

  const isActive = (path) => location.pathname === path

  const drawerContent = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Logo section */}
      <Box sx={{ p: 3, borderBottom: 1, borderColor: 'divider' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar
            sx={{
              width: 48,
              height: 48,
              bgcolor: 'primary.main',
              boxShadow: 2,
            }}
          >
            <LocalHospital />
          </Avatar>
          <Box>
            <Typography variant="h6" fontWeight={700} color="primary">
              HealthVault
            </Typography>
            <Typography variant="caption" color="text.secondary">
              Health Records
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Navigation */}
      <List sx={{ flexGrow: 1, px: 2, py: 2 }}>
        {navigation.map((item) => {
          const Icon = item.icon
          return (
            <ListItem key={item.name} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                component={Link}
                to={item.href}
                selected={isActive(item.href)}
                sx={{
                  borderRadius: 2,
                  '&.Mui-selected': {
                    backgroundColor: 'primary.main',
                    color: 'white',
                    '&:hover': {
                      backgroundColor: 'primary.dark',
                    },
                    '& .MuiListItemIcon-root': {
                      color: 'white',
                    },
                  },
                }}
              >
                <ListItemIcon>
                  <Icon />
                </ListItemIcon>
                <ListItemText
                  primary={item.name}
                  primaryTypographyProps={{
                    fontWeight: isActive(item.href) ? 600 : 500,
                  }}
                />
              </ListItemButton>
            </ListItem>
          )
        })}
      </List>

      <Divider />

      {/* Quick Stats */}
      <Box sx={{ p: 3 }}>
        <Typography
          variant="overline"
          fontWeight={600}
          color="text.secondary"
          sx={{ mb: 2, display: 'block' }}
        >
          Quick Stats
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {quickStats.map((stat) => {
            const Icon = stat.icon
            return (
              <Box
                key={stat.label}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  p: 2,
                  backgroundColor: `${stat.color}.50`,
                  borderRadius: 2,
                  border: 1,
                  borderColor: `${stat.color}.200`,
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Avatar
                    sx={{
                      width: 32,
                      height: 32,
                      bgcolor: `${stat.color}.main`,
                    }}
                  >
                    <Icon sx={{ fontSize: 18 }} />
                  </Avatar>
                  <Typography variant="body2" fontWeight={500}>
                    {stat.label}
                  </Typography>
                </Box>
                <Chip
                  label={stat.value}
                  color={stat.color}
                  size="small"
                  sx={{ fontWeight: 600 }}
                />
              </Box>
            )
          })}
        </Box>
      </Box>
    </Box>
  )

  return (
    <Drawer
      variant={isMobile ? 'temporary' : 'permanent'}
      open={isMobile ? isOpen : true}
      onClose={onClose}
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: drawerWidth,
          boxSizing: 'border-box',
        },
      }}
    >
      {drawerContent}
    </Drawer>
  )
}

export default MUISidebar
