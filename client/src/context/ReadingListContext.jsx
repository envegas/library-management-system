
import { createContext, useContext, useEffect, useReducer } from 'react'

const ReadingListContext = createContext(null)

// 1. Reducer handles all reading list actions
function readingListReducer(state, action) {
  switch (action.type) {
    case 'ADD_BOOK': {
      const bookExists = state.some(
        (book) => String(book.id) === String(action.payload.id)
      )

      if (bookExists) {
        return state
      }

      return [...state, action.payload]
    }

    case 'REMOVE_BOOK':
      return state.filter(
        (book) => String(book.id) !== String(action.payload)
      )

    case 'CLEAR_LIST':
      return []

    default:
      return state
  }
}

// 2. Restore saved reading list from localStorage
function getInitialReadingList() {
  try {
    const savedList = localStorage.getItem('readingList')
    return savedList ? JSON.parse(savedList) : []
  } catch (error) {
    console.error('Could not load reading list:', error)
    return []
  }
}

// 3. Provider makes reading list available throughout the app
export function ReadingListProvider({ children }) {
  const [readingList, dispatch] = useReducer(
    readingListReducer,
    undefined,
    getInitialReadingList
  )

  // 4. Save changes to localStorage
  useEffect(() => {
    localStorage.setItem('readingList', JSON.stringify(readingList))
  }, [readingList])

  return (
    <ReadingListContext.Provider value={{ readingList, dispatch }}>
      {children}
    </ReadingListContext.Provider>
  )
}

// 5. Custom hook for accessing the reading list
export function useReadingList() {
  const context = useContext(ReadingListContext)

  if (!context) {
    throw new Error(
      'useReadingList must be used within a ReadingListProvider'
    )
  }

  return context
}
