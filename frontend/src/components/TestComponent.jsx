import React from 'react'
import { Box, Typography, Button } from '@mui/material'

function TestComponent() {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" gutterBottom>
        Test Component
      </Typography>
      <Typography variant="body1" gutterBottom>
        If you can see this, MUI is working correctly!
      </Typography>
      <Button variant="contained" color="primary">
        Test Button
      </Button>
    </Box>
  )
}

export default TestComponent
