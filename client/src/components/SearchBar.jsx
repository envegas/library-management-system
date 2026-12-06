
import { useEffect, useState } from 'react'

function SearchBar({ onSearch }) {
  const [inputValue, setInputValue] = useState('')

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(inputValue)
    }, 500)

    return () => {
      clearTimeout(timer)
    }
  }, [inputValue, onSearch])

  function handleChange(event) {
    setInputValue(event.target.value)
  }

  return (
    <div className="search-bar">
      <input
        type="text"
        value={inputValue}
        onChange={handleChange}
        placeholder="Search books by title or author..."
      />
    </div>
  )
}

export default SearchBar
