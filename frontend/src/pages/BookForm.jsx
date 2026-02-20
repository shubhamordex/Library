import React, { useState, useEffect } from 'react'
import { Container, TextField, Button, Typography, Paper, Box } from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import { bookApi } from '../services/api'

const BookForm = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEdit = !!id

  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    category: '',
    totalCopies: 0,
    publishedDate: ''
  })

  useEffect(() => {
    if (isEdit) {
      fetchBook()
    }
  }, [id])

  const fetchBook = async () => {
    try {
      const response = await bookApi.getById(id)
      setFormData(response.data)
    } catch (error) {
      console.error('Error fetching book:', error)
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (isEdit) {
        await bookApi.update(id, formData)
      } else {
        await bookApi.create(formData)
      }
      navigate('/books')
    } catch (error) {
      alert('Error saving book: ' + error.response?.data?.message)
    }
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>
          {isEdit ? 'Edit Book' : 'Add New Book'}
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            margin="normal"
            required
          />
          <TextField
            fullWidth
            label="Author"
            name="author"
            value={formData.author}
            onChange={handleChange}
            margin="normal"
            required
          />
          <TextField
            fullWidth
            label="ISBN"
            name="isbn"
            value={formData.isbn}
            onChange={handleChange}
            margin="normal"
            required
          />
          <TextField
            fullWidth
            label="Category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            margin="normal"
          />
          <TextField
            fullWidth
            label="Total Copies"
            name="totalCopies"
            type="number"
            value={formData.totalCopies}
            onChange={handleChange}
            margin="normal"
            required
          />
          <TextField
            fullWidth
            label="Published Date"
            name="publishedDate"
            type="date"
            value={formData.publishedDate}
            onChange={handleChange}
            margin="normal"
            InputLabelProps={{ shrink: true }}
          />

          <Box sx={{ mt: 2, display: 'flex', gap: 2 }}>
            <Button type="submit" variant="contained" fullWidth>
              {isEdit ? 'Update' : 'Add'} Book
            </Button>
            <Button variant="outlined" onClick={() => navigate('/books')} fullWidth>
              Cancel
            </Button>
          </Box>
        </form>
      </Paper>
    </Container>
  )
}

export default BookForm
