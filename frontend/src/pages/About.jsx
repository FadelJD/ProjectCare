import { useState } from 'react'
import './Page.css'

const About = () => {
  const [showDetails, setShowDetails] = useState(false)

  return (
    <div className="page">
      <h1>About Page</h1>
      
      <div className="card">
        <h2>ProjectCare</h2>
        <p>This is a skeleton application built with:</p>
        <ul>
          <li><strong>Backend:</strong> Django + Django REST Framework</li>
          <li><strong>Frontend:</strong> React + Vite</li>
          <li><strong>Routing:</strong> React Router DOM</li>
          <li><strong>State Management:</strong> React Hooks</li>
        </ul>
      </div>

      <div className="card">
        <h2>Toggle Example (useState Hook)</h2>
        <button onClick={() => setShowDetails(!showDetails)}>
          {showDetails ? 'Hide' : 'Show'} Details
        </button>
        {showDetails && (
          <div className="details">
            <p>This is a detail section that toggles using React's useState hook.</p>
            <p>You can use this pattern for modals, dropdowns, and more!</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default About

