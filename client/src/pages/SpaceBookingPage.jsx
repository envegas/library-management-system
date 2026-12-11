
import { useState } from 'react'

function SpaceBookingPage() {
  const [formData, setFormData] = useState({
    space: '',
    date: '',
    startTime: '',
    endTime: '',
  })

  const [message, setMessage] = useState('')

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    setMessage('Booking form submitted successfully!')
    console.log('Booking details:', formData)
  }

  return (
    <div className="auth-container">
      <h1>Book a Library Space</h1>

      {message && <p role="status">{message}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="space">Select Space</label>

          <select
            id="space"
            name="space"
            value={formData.space}
            onChange={handleChange}
            required
          >
            <option value="">Choose a space</option>
            <option value="Study Room">Study Room</option>
            <option value="Meeting Room">Meeting Room</option>
            <option value="Reading Hall">Reading Hall</option>
          </select>
        </div>

        <div>
          <label htmlFor="date">Booking Date</label>

          <input
            id="date"
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            min={new Date().toISOString().split('T')[0]}
            required
          />
        </div>

        <div>
          <label htmlFor="startTime">Start Time</label>

          <input
            id="startTime"
            type="time"
            name="startTime"
            value={formData.startTime}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label htmlFor="endTime">End Time</label>

          <input
            id="endTime"
            type="time"
            name="endTime"
            value={formData.endTime}
            onChange={handleChange}
            min={formData.startTime || undefined}
            required
          />
        </div>

        <button type="submit">
          Submit Booking
        </button>
      </form>
    </div>
  )
}

export default SpaceBookingPage
