import React from 'react'
import { Container, Typography, Paper, Box, Chip } from '@mui/material'
import { useAuth } from '../context/AuthContext'

const Profile = () => {
  const { user } = useAuth()

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Paper sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom>
          Profile
        </Typography>

        <Box sx={{ mt: 3 }}>
          <Typography variant="subtitle1" color="textSecondary">
            Name
          </Typography>
          <Typography variant="h6" gutterBottom>
            {user?.name}
          </Typography>

          <Typography variant="subtitle1" color="textSecondary" sx={{ mt: 2 }}>
            Email
          </Typography>
          <Typography variant="h6" gutterBottom>
            {user?.email}
          </Typography>

          <Typography variant="subtitle1" color="textSecondary" sx={{ mt: 2 }}>
            Role
          </Typography>
          <Box sx={{ mt: 1 }}>
            <Chip 
              label={user?.role} 
              color={user?.role === 'ADMIN' ? 'primary' : user?.role === 'LIBRARIAN' ? 'secondary' : 'default'}
            />
          </Box>
        </Box>
      </Paper>
    </Container>
  )
}

export default Profile
