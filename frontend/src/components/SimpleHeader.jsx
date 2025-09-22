import React from 'react'
import { AppBar, Toolbar, Typography, Box } from '@mui/material'

function SimpleHeader() {
  return (
    <AppBar position="sticky" elevation={0}>
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          HealthVault
        </Typography>
        <Box>
          <Typography variant="body2">
            Dr. Sarah Johnson
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  )
}

export default SimpleHeader
