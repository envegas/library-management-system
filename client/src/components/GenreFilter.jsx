
import { useEffect, useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL

function GenreFilter({ selectedGenre, onGenreChange }) {
  const [genres, setGenres] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function fetchGenres() {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(`${API_URL}/genres`, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error('Failed to fetch genres.')
        }

        const result = await response.json()

        if (!Array.isArray(result)) {
          throw new Error('Unexpected genre response format.')
        }

        setGenres(result)

      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message)
        }

      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    fetchGenres()

    return () => controller.abort()
  }, [])

  if (loading) {
    return <p>Loading genres...</p>
  }

  if (error) {
    return <p role="alert">Error: {error}</p>
  }

  return (
    <div className="genre-filter">
      <label htmlFor="genre">
        Filter by genre:
      </label>

      <select
        id="genre"
        value={selectedGenre}
        onChange={(event) => onGenreChange(event.target.value)}
      >
        <option value="">All Genres</option>

        {genres.map((genre) => (
          <option key={genre.id} value={genre.id}>
            {genre.name} ({genre._count.books})
          </option>
        ))}
      </select>
    </div>
  )
}

export default GenreFilter
