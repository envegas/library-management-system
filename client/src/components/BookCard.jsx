
import { Link } from 'react-router-dom'
import { useReadingList } from '../context/ReadingListContext'

function BookCard({ book }) {
  const { readingList, dispatch } = useReadingList()

  const isInReadingList = readingList.some(
    (item) => String(item.id) === String(book.id)
  )

  function handleReadingListAction() {
    if (isInReadingList) {
      dispatch({
        type: 'REMOVE_BOOK',
        payload: book.id,
      })
    } else {
      dispatch({
        type: 'ADD_BOOK',
        payload: book,
      })
    }
  }

  return (
    <div className="book-card">
      <h3>{book.title}</h3>

      <p>Author: {book.author}</p>

      <p>Genre: {book.genre?.name || 'Uncategorized'}</p>

      <p>
        Status: {book.isAvailable ? 'Available' : 'Borrowed'}
      </p>

      <Link to={`/books/${book.id}`}>
        View Details
      </Link>

      <button
        type="button"
        onClick={handleReadingListAction}
      >
        {isInReadingList
          ? 'Remove from Reading List'
          : 'Add to Reading List'}
      </button>
    </div>
  )
}

export default BookCard
