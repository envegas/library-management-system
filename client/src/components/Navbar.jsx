
import { Link } from 'react-router-dom'
import { useReadingList } from '../context/ReadingListContext'

function Navbar() {
  const { readingList } = useReadingList()

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        Library Management System
      </Link>

      <div className="navbar-links">
        <Link to="/">Catalog</Link>

        <Link to="/spaces/book">Book a Space</Link>

        <span>
          Reading List ({readingList.length})
        </span>

        <Link to="/login">Login</Link>

        <Link to="/register">Register</Link>
      </div>
    </nav>
  )
}

export default Navbar
