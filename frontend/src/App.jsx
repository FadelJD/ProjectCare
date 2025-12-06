import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
// COMMENTED OUT: Convex integration - TypeScript syntax issues
// import { ConvexProvider } from 'convex/react'
// import { convex } from './lib/convex'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Chatbot from './pages/Chatbot'
import { Component } from 'react'

// Error boundary to catch crashes
class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    console.error('App error:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '20px', textAlign: 'center' }}>
          <h2>Something went wrong</h2>
          <p>{this.state.error && this.state.error.message}</p>
          <button onClick={() => window.location.reload()}>Reload Page</button>
        </div>
      )
    }
    return this.props.children
  }
}

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/sample" element={<Chatbot />} />
          </Routes>
        </Layout>
      </Router>
    </ErrorBoundary>
  )
}

export default App

