import React, { useState, useEffect } from 'react'
import { Container, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip, Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Box } from '@mui/material'
import { useAuth } from '../context/AuthContext'
import { transactionApi, bookApi } from '../services/api'

const Transactions = () => {
  const { user, isLibrarian } = useAuth()
  const [transactions, setTransactions] = useState([])
  const [books, setBooks] = useState([])
  const [openIssueDialog, setOpenIssueDialog] = useState(false)
  const [selectedBook, setSelectedBook] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const transactionsRes = await transactionApi.getAll({ size: 1000 })
      const booksRes = await bookApi.getAll({ size: 1000 })
      
      let transData = transactionsRes.data.content || transactionsRes.data
      const booksData = booksRes.data.content || booksRes.data
      
      // Filter by user role
      if (!isLibrarian) {
        transData = transData.filter(t => t.userId === user.id)
      }
      
      setTransactions(transData)
      setBooks(booksData.filter(b => b.availableCopies > 0))
    } catch (error) {
      console.error('Error fetching data:', error)
    }
    setLoading(false)
  }

  const handleIssueBook = async () => {
    try {
      await transactionApi.issue({ bookId: parseInt(selectedBook) })
      alert('Book issued successfully!')
      setOpenIssueDialog(false)
      setSelectedBook('')
      fetchData()
    } catch (error) {
      alert('Error issuing book: ' + error.response?.data?.message)
    }
  }

  const handleReturnBook = async (transactionId) => {
    try {
      await transactionApi.return(transactionId)
      alert('Book returned successfully!')
      fetchData()
    } catch (error) {
      alert('Error returning book: ' + error.response?.data?.message)
    }
  }

  const getStatusChip = (transaction) => {
    if (transaction.returnDate) {
      return <Chip label="Returned" color="success" size="small" />
    }
    
    const dueDate = new Date(transaction.dueDate)
    const now = new Date()
    
    if (now > dueDate) {
      return <Chip label="Overdue" color="error" size="small" />
    }
    
    return <Chip label="Issued" color="warning" size="small" />
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Transactions
      </Typography>

      {(isLibrarian) && (
        <Button 
          variant="contained" 
          onClick={() => setOpenIssueDialog(true)}
          sx={{ mb: 2 }}
        >
          Issue New Book
        </Button>
      )}

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Book Title</TableCell>
              <TableCell>User</TableCell>
              <TableCell>Issue Date</TableCell>
              <TableCell>Due Date</TableCell>
              <TableCell>Return Date</TableCell>
              <TableCell align="right">Fine (₹)</TableCell>
              <TableCell>Status</TableCell>
              {isLibrarian && <TableCell>Actions</TableCell>}
            </TableRow>
          </TableHead>
          <TableBody>
            {transactions.map((transaction) => (
              <TableRow key={transaction.id}>
                <TableCell>{transaction.bookTitle || 'N/A'}</TableCell>
                <TableCell>{transaction.userName || 'N/A'}</TableCell>
                <TableCell>{new Date(transaction.issueDate).toLocaleDateString()}</TableCell>
                <TableCell>{new Date(transaction.dueDate).toLocaleDateString()}</TableCell>
                <TableCell>
                  {transaction.returnDate ? new Date(transaction.returnDate).toLocaleDateString() : '-'}
                </TableCell>
                <TableCell align="right">{transaction.fineAmount || 0}</TableCell>
                <TableCell>{getStatusChip(transaction)}</TableCell>
                {isLibrarian && !transaction.returnDate && (
                  <TableCell>
                    <Button
                      variant="contained"
                      size="small"
                      onClick={() => handleReturnBook(transaction.id)}
                    >
                      Return
                    </Button>
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {transactions.length === 0 && !loading && (
        <Typography variant="body1" sx={{ mt: 2, textAlign: 'center' }}>
          No transactions found.
        </Typography>
      )}

      {/* Issue Book Dialog */}
      <Dialog open={openIssueDialog} onClose={() => setOpenIssueDialog(false)}>
        <DialogTitle>Issue Book</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2 }}>
            <TextField
              select
              fullWidth
              label="Select Book"
              value={selectedBook}
              onChange={(e) => setSelectedBook(e.target.value)}
              SelectProps={{ native: true }}
            >
              <option value="">Select a book</option>
              {books.map((book) => (
                <option key={book.id} value={book.id}>
                  {book.title} - {book.availableCopies} available
                </option>
              ))}
            </TextField>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenIssueDialog(false)}>Cancel</Button>
          <Button onClick={handleIssueBook} variant="contained" disabled={!selectedBook}>
            Issue
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  )
}

export default Transactions
