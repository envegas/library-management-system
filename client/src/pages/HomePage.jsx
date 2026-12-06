import { useCallback, useState } from 'react'

import BookGrid from '../components/BookGrid'
import SearchBar from '../components/SearchBar'
import GenreFilter from '../components/GenreFilter'

function HomePage() {
  const [search, setSearch] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('')

  const handleSearch = useCallback((value) => {
    setSearch(value)
  }, [])

  return (
    <main className="home-page">
      <h1>Library Catalog</h1>

      <SearchBar onSearch={handleSearch} />

      <GenreFilter
        selectedGenre={selectedGenre}
        onGenreChange={setSelectedGenre}
      />

      <BookGrid
        genreId={selectedGenre}
        search={search}
      />
    </main>
  )
}

export default HomePage