import React from 'react'
import { Box, Typography, Button, Card, CardContent } from '@mui/material'

function SimpleHome() {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h3" gutterBottom>
        HealthVault - Simple Test
      </Typography>
      <Typography variant="body1" gutterBottom>
        If you can see this, the basic MUI setup is working!
      </Typography>
      
      <Card sx={{ mt: 3, maxWidth: 400 }}>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Test Card
          </Typography>
          <Typography variant="body2" gutterBottom>
            This is a simple MUI card to test the theme.
          </Typography>
          <Button variant="contained" color="primary" sx={{ mt: 2 }}>
            Test Button
          </Button>
        </CardContent>
      </Card>
    </Box>
  )
}

export default SimpleHome
