import React from 'react'
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const navigate = useNavigate()
  const { user, logout, isAdmin } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Library Management System
        </Typography>
        
        {user && (
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <Typography variant="body2">
              Welcome, {user.name} ({user.role})
            </Typography>
            
            <Button color="inherit" onClick={() => navigate('/')}>
              Dashboard
            </Button>
            
            <Button color="inherit" onClick={() => navigate('/books')}>
              Books
            </Button>
            
            {isAdmin && (
              <Button color="inherit" onClick={() => navigate('/books/add')}>
                Add Book
              </Button>
            )}
            
            <Button color="inherit" onClick={() => navigate('/transactions')}>
              Transactions
            </Button>
            
            <Button color="inherit" onClick={() => navigate('/profile')}>
              Profile
            </Button>
            
            <Button color="inherit" onClick={handleLogout}>
              Logout
            </Button>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  )
}

export default Navbar
