import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import ConfigScreen from './components/ConfigScreen/ConfigScreen'
import GameScreen from './components/GameScreen/GameScreen'

function App() {
  return (
    <div data-theme="steampunk" className="min-h-screen bg-transparent">
      <Router>
        <div className="container mx-auto px-4">
          <header className="text-center py-4 relative">
            {/* Compact Title */}
            <h1 className="font-sherlock text-2xl md:text-3xl font-bold text-brass glow-text mb-2">
              Mindspinner Challenge
            </h1>
            <p className="font-body text-sm md:text-base text-victorian-cream/80 mb-4 italic">
              "Ein mechanisches Puzzle für kluge Köpfe"
            </p>
            
            {/* Compact ornamental divider */}
            <div className="flex justify-center items-center space-x-2 mb-2">
              <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-brass to-copper"></div>
              <div className="w-2 h-2 border border-brass rotate-45 bg-copper/20"></div>
              <div className="w-12 h-0.5 bg-gradient-to-l from-transparent via-brass to-copper"></div>
            </div>
          </header>
          
          <main className="pb-8">
            <Routes>
              <Route path="/" element={<ConfigScreen />} />
              <Route path="/game" element={<GameScreen />} />
            </Routes>
          </main>
          
          <footer className="text-center py-6 text-sm relative">
            <div className="flex justify-center items-center space-x-6 text-brass/90">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 border border-copper rounded-full flex items-center justify-center">
                  <div className="w-1 h-1 bg-copper rounded-full"></div>
                </div>
                <span className="font-body italic">Powered by Steam & Gears</span>
                <div className="w-4 h-4 border border-copper rounded-full flex items-center justify-center">
                  <div className="w-1 h-1 bg-copper rounded-full"></div>
                </div>
              </div>
            </div>
            <p className="mt-2 font-sherlock text-brass/80">⚙️ "Ingenium et Industria" ⚙️</p>
          </footer>
        </div>
      </Router>
    </div>
  )
}

export default App
