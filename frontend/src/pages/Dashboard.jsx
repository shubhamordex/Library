import React, { useState, useEffect } from 'react'
import { Container, Grid, Card, CardContent, Typography, Box } from '@mui/material'
import { useAuth } from '../context/AuthContext'
import { bookApi, transactionApi } from '../services/api'

const Dashboard = () => {
  const { user, isAdmin } = useAuth()
  const [stats, setStats] = useState({
    totalBooks: 0,
    availableBooks: 0,
    totalTransactions: 0,
    pendingReturns: 0,
    totalFines: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const booksRes = await bookApi.getAll({ size: 1000 })
      const transactionsRes = await transactionApi.getAll({ size: 1000 })
      
      const books = booksRes.data.content || booksRes.data
      const transactions = transactionsRes.data.content || transactionsRes.data
      
      const pendingReturns = transactions.filter(t => !t.returnDate && new Date(t.dueDate) < new Date())
      
      setStats({
        totalBooks: books.length,
        availableBooks: books.reduce((acc, b) => acc + (b.availableCopies || 0), 0),
        totalTransactions: transactions.length,
        pendingReturns: pendingReturns.length,
        totalFines: transactions.reduce((acc, t) => acc + (t.fineAmount || 0), 0)
      })
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    }
    setLoading(false)
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>
      
      <Typography variant="h6" gutterBottom>
        Welcome, {user?.name}!
      </Typography>

      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Total Books
              </Typography>
              <Typography variant="h4">
                {stats.totalBooks}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Available Copies
              </Typography>
              <Typography variant="h4">
                {stats.availableBooks}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Total Transactions
              </Typography>
              <Typography variant="h4">
                {stats.totalTransactions}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {(isAdmin) && (
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Typography color="textSecondary" gutterBottom>
                  Pending Returns
                </Typography>
                <Typography variant="h4" color="warning.main">
                  {stats.pendingReturns}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        )}

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Total Fines
              </Typography>
              <Typography variant="h4" color="error.main">
                ₹{stats.totalFines}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  )
}

export default Dashboard
