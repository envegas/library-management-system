
import { useEffect, useState } from 'react'
import BookCard from './BookCard'

const API_URL = import.meta.env.VITE_API_URL

function BookGrid({ genreId = '', search = '' }) {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchBooks() {
      setLoading(true)
      setError('')

      try {
        const params = new URLSearchParams()

        if (genreId) {
          params.set('genreId', genreId)
        }

        if (search.trim()) {
          params.set('search', search.trim())
        }

        const queryString = params.toString()

        const url = `${API_URL}/books${queryString ? `?${queryString}` : ''}`

        const response = await fetch(url, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`Failed to fetch books. Status: ${response.status}`)
        }

        const result = await response.json()

        const fetchedBooks = Array.isArray(result)
          ? result
          : result.data

        if (!Array.isArray(fetchedBooks)) {
          throw new Error('Unexpected API response format.')
        }

        setBooks(fetchedBooks)

      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Something went wrong.')
        }

      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchBooks()

    return () => controller.abort()

  }, [genreId, search])

  if (loading) return <p>Loading books...</p>

  if (error) return <p role="alert">Error: {error}</p>

  if (books.length === 0) return <p>No books found.</p>

  return (
    <div className="book-grid">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  )
}

export default BookGrid
