import React, { useState } from 'react'
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Box,
  TextField,
  InputAdornment,
  Badge,
  Avatar,
  Menu,
  MenuItem,
  Chip,
  useTheme,
  useMediaQuery,
} from '@mui/material'
import {
  Menu as MenuIcon,
  Search,
  Notifications,
  Wifi,
  WifiOff,
  Shield,
  Person,
  Logout,
} from '@mui/icons-material'
import { useAuth } from '../context/AuthContext'

function MUIHeader({ onMenuClick }) {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'))
  const { logout, user } = useAuth()
  
  // Mock data for now
  const systemStatus = 'online'
  const notifications = []
  const [searchQuery, setSearchQuery] = useState('')
  const [anchorEl, setAnchorEl] = useState(null)

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget)
  }

  const handleProfileMenuClose = () => {
    setAnchorEl(null)
  }

  const handleLogout = () => {
    logout()
    handleProfileMenuClose()
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'online':
        return 'success'
      case 'offline':
        return 'error'
      case 'high':
        return 'success'
      case 'medium':
        return 'warning'
      case 'low':
        return 'error'
      default:
        return 'default'
    }
  }

  return (
    <AppBar position="sticky" elevation={0}>
      <Toolbar sx={{ px: { xs: 2, sm: 3 }, py: 1 }}>
        {/* Mobile menu button */}
        {isMobile && (
          <IconButton
            edge="start"
            color="inherit"
            onClick={onMenuClick}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
        )}

        {/* Search bar */}
        <Box sx={{ flexGrow: 1, maxWidth: 600, mx: 'auto' }}>
          <TextField
            fullWidth
            size="small"
            placeholder="Search patients, records..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search color="action" />
                </InputAdornment>
              ),
            }}
            sx={{
              '& .MuiOutlinedInput-root': {
                backgroundColor: 'background.paper',
                borderRadius: 2,
              },
            }}
          />
        </Box>

        {/* Status indicators and user info */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, ml: 2 }}>
          {/* System status */}
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Chip
              icon={systemStatus === 'online' ? <Wifi /> : <WifiOff />}
              label={systemStatus === 'online' ? 'Online' : 'Offline'}
              color={getStatusColor(systemStatus)}
              size="small"
              variant="outlined"
            />
            <Chip
              icon={<Shield />}
              label="High"
              color="success"
              size="small"
              variant="outlined"
            />
          </Box>

          {/* Notifications */}
          <IconButton color="inherit">
            <Badge badgeContent={notifications.length} color="error">
              <Notifications />
            </Badge>
          </IconButton>

          {/* User profile */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Avatar
              sx={{ width: 32, height: 32, bgcolor: 'primary.main' }}
              onClick={handleProfileMenuOpen}
            >
              <Person />
            </Avatar>
            <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
              <Typography variant="body2" fontWeight={600}>
                {user?.name || 'Dr. Sarah Johnson'}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Internal Medicine
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Profile menu */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleProfileMenuClose}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'right',
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'right',
          }}
        >
          <MenuItem onClick={handleProfileMenuClose}>
            <Person sx={{ mr: 1 }} />
            Profile
          </MenuItem>
          <MenuItem onClick={handleLogout}>
            <Logout sx={{ mr: 1 }} />
            Logout
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  )
}

export default MUIHeader
