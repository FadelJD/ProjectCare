import { useState, useEffect } from 'react'
import './Page.css'

const Home = () => {
  const [count, setCount] = useState(0)
  const [message, setMessage] = useState('')

  useEffect(() => {
    // Example of using useEffect hook
    setMessage('Welcome to ProjectCare!')
  }, [])

  return (
    <div className="page">
      <h1>Home Page</h1>
      <p className="message">{message}</p>
      
      <div className="card">
        <h2>Counter Example (React Hook)</h2>
        <p>Current count: <strong>{count}</strong></p>
        <div className="button-group">
          <button onClick={() => setCount(count + 1)}>Increment</button>
          <button onClick={() => setCount(count - 1)}>Decrement</button>
          <button onClick={() => setCount(0)}>Reset</button>
        </div>
      </div>

      <div className="card">
        <h2>Getting Started</h2>
        <p>This is a minimal React + Vite setup with routing and hooks.</p>
        <ul>
          <li>✅ React Router for navigation</li>
          <li>✅ React Hooks (useState, useEffect)</li>
          <li>✅ Sample templates/pages</li>
          <li>✅ Connected to Django backend</li>
        </ul>
      </div>
    </div>
  )
}

export default Home

