import { useEffect } from 'react'
import { createBrowserRouter, RouterProvider, Outlet, useNavigate, useLocation } from 'react-router-dom'
import ConfigScreen from './components/ConfigScreen/ConfigScreen'
import GameScreen from './components/GameScreen/GameScreen'
import { useGameStore } from './stores/gameStore'

// Layout component that wraps all routes
const Layout = () => {
  return (
    <div data-theme="sherlock" className="min-h-screen">
      <div className="container mx-auto px-4">
        <header className="text-center py-8">
          <h1 className="font-sherlock text-6xl font-bold text-sherlock-gold glow-text mb-2">
            🎩 Quizlock Holmes
          </h1>
          <h2 className="font-sherlock text-2xl text-sherlock-gold/80 mb-6">
            Mind Palace Challenge
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-sherlock-gold to-transparent mx-auto"></div>
        </header>
        
        <main className="pb-8">
          <Outlet />
        </main>
        
        <footer className="text-center py-4 text-sm text-sherlock-gold/60">
          <p>🔍 "The game is afoot!" - Sherlock Holmes</p>
        </footer>
      </div>
    </div>
  )
}

// Root component that handles initial navigation
const RootRoute = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { gameConfig } = useGameStore()
  
  useEffect(() => {
    // Only redirect if we're on the root path and have a game config
    if (location.pathname === '/' && gameConfig) {
      navigate('/game', { replace: true })
    }
  }, [gameConfig, navigate, location.pathname])
  
  return <ConfigScreen />
}

// Error boundary component for routing errors
const ErrorBoundary = () => {
  const navigate = useNavigate()
  
  useEffect(() => {
    // If there's a routing error, navigate back to config
    navigate('/', { replace: true })
  }, [navigate])
  
  return (
    <div className="text-center py-12">
      <h2 className="font-sherlock text-3xl text-sherlock-gold mb-4">
        🔍 Something went wrong!
      </h2>
      <p className="text-sherlock-gold/80 mb-6">
        Returning to the configuration screen...
      </p>
    </div>
  )
}

// Router configuration for React Router v7
const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <Layout><ErrorBoundary /></Layout>,
    children: [
      {
        index: true,
        element: <RootRoute />
      },
      {
        path: 'game',
        element: <GameScreen />
      }
    ]
  }
])

function App() {
  return <RouterProvider router={router} />
}

export default App
