import { useState, useEffect } from 'react'
import axios from 'axios'
import './Page.css'

const SampleData = () => {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Fetch data from Django backend
    const fetchData = async () => {
      try {
        setLoading(true)
        const response = await axios.get('http://localhost:8000/api/sample/')
        setData(response.data.data)
        setError(null)
      } catch (err) {
        setError('Failed to fetch data. Make sure the Django backend is running on http://localhost:8000')
        console.error('Error fetching data:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return (
    <div className="page">
      <h1>Sample Data Page</h1>
      
      <div className="card">
        <h2>Data from Django Backend</h2>
        <p>This page demonstrates fetching data from the Django API using useEffect and useState hooks.</p>
        
        {loading && <p className="loading">Loading...</p>}
        {error && <p className="error">{error}</p>}
        
        {!loading && !error && (
          <div className="data-list">
            {data.map((item) => (
              <div key={item.id} className="data-item">
                <h3>{item.name}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="card">
        <h2>API Endpoints</h2>
        <ul>
          <li><code>GET /api/health/</code> - Health check</li>
          <li><code>GET /api/sample/</code> - Sample data</li>
        </ul>
      </div>
    </div>
  )
}

export default SampleData

