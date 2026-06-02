// App.jsx is the main React component for the clock app.
// It imports `date-fns` to format the current date and time.
// Styles are imported from `App.css` to keep the layout and design separate.
import { useEffect, useState } from 'react'
import { format } from 'date-fns'
import './App.css'

const DATE_FORMAT = "EEEE, MMMM do yyyy"
const TIME_FORMAT = "hh:mm:ss a"

function App() {
  // `now` holds the current time and updates every second.
  const [now, setNow] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    // JSX describes the rendered clock structure.
    // `main.app-shell` is the top-level container.
    <main className="app-main">
      <section className="clock-card">
        <div className="clock-title">
          <span>Clock</span>
        </div>

        <div className="clock-display">
          {/* Format the time and date with date-fns */}
          <span className="clock-time">{format(now, TIME_FORMAT)}</span>
          <span className="clock-date">{format(now, DATE_FORMAT)}</span>
        </div>
      </section>
    </main>
  )
}

export default App
