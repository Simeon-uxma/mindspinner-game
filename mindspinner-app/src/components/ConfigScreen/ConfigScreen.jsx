import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useGameStore } from '../../stores/gameStore'

const DEFAULT_CATEGORIES = [
  { id: 1, name: 'Sport & Action', color: '#1a3a2e' },
  { id: 2, name: 'Musik & Film', color: '#5f9e8f' },
  { id: 3, name: 'Bibel & Glaube', color: '#2d4f42' },
  { id: 4, name: 'Natur & Tiere', color: '#b87333' },
  { id: 5, name: 'Fun Facts', color: '#c9a961' },
  { id: 6, name: 'Erdkunde & Länder', color: '#3d2817' },
  { id: 7, name: 'Geschichte & Politik', color: '#5c1e1e' },
  { id: 8, name: 'Jugendkultur & Trends', color: '#1a3a2e' },
  { id: 9, name: 'Technik & Wissenschaft', color: '#5f9e8f' },
  { id: 10, name: 'Freizeit & Spiele', color: '#b87333' },
  { id: 11, name: 'Allgemeinwissen', color: '#2d4f42' },
  { id: 12, name: '🎭 Joker-Mechanismus', color: '#b7410e', isJoker: true }
]

const ConfigScreen = () => {
  const navigate = useNavigate()
  const { setGameConfig, resetGame } = useGameStore()
  
  const [categories, setCategories] = useState(DEFAULT_CATEGORIES)
  const [specialEffects, setSpecialEffects] = useState({
    doublePoints: { enabled: true, count: 2, name: '⚙️ Mechanische Verstärkung' },
    risk: { enabled: true, count: 2, name: '🔥 Dampfkessel-Risiko' },
    teamSwap: { enabled: true, count: 1, name: '🔄 Getriebe-Wechsel' },
    reveal: { enabled: true, count: 2, name: '🔍 Analytische Durchleuchtung' }
  })
  const [gameSettings, setGameSettings] = useState({
    timerDuration: 20,
    totalRounds: 15,
    soundEnabled: true
  })

  const handleCategoryChange = (id, field, value) => {
    setCategories(prev => 
      prev.map(cat => 
        cat.id === id ? { ...cat, [field]: value } : cat
      )
    )
  }

  const addCategory = () => {
    // Extrahiere die einzigartigen Farben aus den aktuellen Kategorien
    const uniqueColors = [...new Set(categories.map(cat => cat.color))]
    
    const newId = Math.max(...categories.map(c => c.id)) + 1
    // Verwende die Farben zyklisch aus den vorhandenen Kategorien
    const colorIndex = categories.length % uniqueColors.length
    
    setCategories(prev => [...prev, {
      id: newId,
      name: 'Neue Kategorie',
      color: uniqueColors[colorIndex]
    }])
  }

  const removeCategory = (id) => {
    setCategories(prev => prev.filter(cat => cat.id !== id))
  }

  const handleSpecialEffectChange = (effect, field, value) => {
    setSpecialEffects(prev => ({
      ...prev,
      [effect]: { ...prev[effect], [field]: value }
    }))
  }

  const startGame = () => {
    const config = {
      categories: categories.filter(cat => cat.name.trim()),
      specialEffects,
      gameSettings
    }
    
    // Reset complete game state for new game
    resetGame()
    setGameConfig(config)
    navigate('/game')
  }

  return (
    <div className="max-w-5xl mx-auto px-4">
      <div className="victorian-card p-4 md:p-8 lg:p-10 steampunk-shadow">
        <div className="text-center mb-10 relative">
          {/* Decorative header gears */}
          <div className="absolute top-0 left-8 w-8 h-8 border-2 border-brass rounded-full animate-spin opacity-40" style={{animationDuration: '10s'}}>
            <div className="absolute inset-1 w-1 h-1 bg-brass rounded-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
          </div>
          <div className="absolute top-4 right-12 w-6 h-6 border-2 border-copper rounded-full animate-spin opacity-30" style={{animationDuration: '8s', animationDirection: 'reverse'}}>
            <div className="absolute inset-1 w-1 h-1 bg-copper rounded-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
          </div>
          
          <h2 className="font-sherlock text-3xl md:text-4xl lg:text-5xl font-bold text-victorian-brown mb-4">
            ⚙️ Mechanismus Konfiguration
          </h2>
          <p className="text-victorian-brown/70 text-lg md:text-xl font-body italic">
            Bereite den Mindspinner für die große Herausforderung vor
          </p>
          
          {/* Victorian ornamental divider */}
          <div className="flex justify-center items-center space-x-4 mt-6">
            <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-brass to-copper"></div>
            <div className="w-4 h-4 border-2 border-brass rotate-45 bg-copper/20"></div>
            <div className="w-20 h-0.5 bg-gradient-to-l from-transparent via-brass to-copper"></div>
          </div>
        </div>

        {/* Kategorien Sektion */}
        <div className="mb-10">
          <div className="flex items-center justify-center mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 border-2 border-brass rounded-full flex items-center justify-center">
                <span className="text-brass text-sm">⚙</span>
              </div>
              <h3 className="font-sherlock text-3xl font-semibold text-victorian-brown">
                Rad-Segmente ({categories.length})
              </h3>
              <div className="w-8 h-8 border-2 border-brass rounded-full flex items-center justify-center">
                <span className="text-brass text-sm">⚙</span>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6 mb-6">
            {categories.map((category, index) => (
              <div key={category.id} className="flex items-center gap-4 p-5 bg-victorian-parchment/90 rounded-lg border-2 border-brass/30 steampunk-shadow relative">
                {/* Decorative corner elements */}
                <div className="absolute top-1 left-1 w-2 h-2 border border-brass/50 rotate-45"></div>
                <div className="absolute top-1 right-1 w-2 h-2 border border-brass/50 rotate-45"></div>
                <div className="absolute bottom-1 left-1 w-2 h-2 border border-brass/50 rotate-45"></div>
                <div className="absolute bottom-1 right-1 w-2 h-2 border border-brass/50 rotate-45"></div>
                
                <span className="text-lg font-bold text-victorian-brown w-8">{index + 1}</span>
                
                <input
                  type="color"
                  value={category.color}
                  onChange={(e) => handleCategoryChange(category.id, 'color', e.target.value)}
                  className="w-10 h-10 rounded-lg border-2 border-brass cursor-pointer"
                  disabled={category.isJoker}
                />
                
                <input
                  type="text"
                  value={category.name}
                  onChange={(e) => handleCategoryChange(category.id, 'name', e.target.value)}
                  className="flex-1 px-4 py-3 border-2 border-brass/40 rounded-lg bg-victorian-cream/80 text-victorian-brown font-body font-semibold focus:ring-2 focus:ring-brass focus:border-brass"
                  disabled={category.isJoker}
                />
                
                {!category.isJoker && (
                  <button
                    onClick={() => removeCategory(category.id)}
                    className="w-10 h-10 rounded-lg bg-rust-orange/80 text-white border-2 border-rust-orange hover:bg-rust-orange hover:scale-105 transition-all duration-200 flex items-center justify-center"
                  >
                    ❌
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={addCategory}
              className="steampunk-btn font-sherlock text-lg px-8 py-4 rounded-lg transform transition-all duration-300 hover:scale-105"
            >
              <div className="flex items-center space-x-2">
                <span>⚙</span>
                <span className="text-victorian-brown font-bold">Neues Segment hinzufügen</span>
                <span>⚙</span>
              </div>
            </button>
          </div>
        </div>

        {/* Spezialeffekte Sektion */}
        <div className="mb-10">
          <div className="flex items-center justify-center mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 border-2 border-copper rounded-full flex items-center justify-center">
                <span className="text-copper text-sm">🔧</span>
              </div>
              <h3 className="font-sherlock text-3xl font-semibold text-victorian-brown">
                Mechanische Effekte
              </h3>
              <div className="w-8 h-8 border-2 border-copper rounded-full flex items-center justify-center">
                <span className="text-copper text-sm">🔧</span>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
            {Object.entries(specialEffects).map(([key, effect]) => (
              <div key={key} className="p-6 bg-victorian-parchment/90 rounded-lg border-2 border-copper/40 steampunk-shadow relative">
                {/* Decorative steam pipes */}
                <div className="absolute top-2 right-2 w-4 h-1 bg-copper/30 rounded-full"></div>
                <div className="absolute top-4 right-1 w-2 h-1 bg-copper/20 rounded-full"></div>
                
                <div className="flex items-center justify-between mb-4">
                  <label className="font-sherlock text-lg font-bold text-victorian-brown">
                    {effect.name}
                  </label>
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={effect.enabled}
                      onChange={(e) => handleSpecialEffectChange(key, 'enabled', e.target.checked)}
                      className="w-6 h-6 rounded-lg border-2 border-copper checked:bg-copper checked:border-copper focus:ring-2 focus:ring-copper/50"
                    />
                    <div className="absolute inset-0 pointer-events-none">
                      {effect.enabled && (
                        <div className="w-full h-full flex items-center justify-center text-white text-sm">✓</div>
                      )}
                    </div>
                  </div>
                </div>
                
                {effect.enabled && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-body text-victorian-brown font-semibold">Häufigkeit:</span>
                      <span className="font-sherlock text-lg font-bold text-brass">{effect.count}x</span>
                    </div>
                    
                    <div className="relative">
                      <input
                        type="range"
                        min="1"
                        max="10"
                        value={effect.count}
                        onChange={(e) => handleSpecialEffectChange(key, 'count', parseInt(e.target.value))}
                        className="w-full h-2 bg-copper/20 rounded-lg appearance-none cursor-pointer slider"
                        style={{
                          background: `linear-gradient(to right, #b87333 0%, #b87333 ${effect.count * 10}%, rgba(184, 115, 51, 0.2) ${effect.count * 10}%, rgba(184, 115, 51, 0.2) 100%)`
                        }}
                      />
                      <div className="flex justify-between text-xs mt-1 px-1 text-victorian-brown/60 font-body">
                        <span>Selten</span>
                        <span>Normal</span>
                        <span>Häufig</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Spieleinstellungen */}
        <div className="mb-10">
          <div className="flex items-center justify-center mb-6">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 border-2 border-patina rounded-full flex items-center justify-center">
                <span className="text-patina text-sm">🔩</span>
              </div>
              <h3 className="font-sherlock text-3xl font-semibold text-victorian-brown">
                Mechanismus-Einstellungen
              </h3>
              <div className="w-8 h-8 border-2 border-patina rounded-full flex items-center justify-center">
                <span className="text-patina text-sm">🔩</span>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            <div className="p-6 bg-victorian-parchment/90 rounded-lg border-2 border-patina/40 steampunk-shadow">
              <label className="block mb-3">
                <span className="font-sherlock text-lg font-bold text-victorian-brown">Zeitdruck (Sekunden)</span>
                <span className="font-body text-sm text-victorian-brown/70 block mt-1">Bedenkzeit pro Runde</span>
              </label>
              <div className="relative">
                <input
                  type="number"
                  min="10"
                  max="60"
                  value={gameSettings.timerDuration}
                  onChange={(e) => setGameSettings(prev => ({ ...prev, timerDuration: parseInt(e.target.value) }))}
                  className="w-full px-4 py-3 border-2 border-patina/40 rounded-lg bg-victorian-cream/80 text-victorian-brown font-sherlock text-xl text-center font-bold focus:ring-2 focus:ring-patina focus:border-patina"
                />
                <div className="absolute right-3 top-3 text-patina">⏰</div>
              </div>
            </div>

            <div className="p-6 bg-victorian-parchment/90 rounded-lg border-2 border-patina/40 steampunk-shadow">
              <label className="block mb-3">
                <span className="font-sherlock text-lg font-bold text-victorian-brown">Spielrunden</span>
                <span className="font-body text-sm text-victorian-brown/70 block mt-1">Anzahl der Durchgänge</span>
              </label>
              <div className="relative">
                <input
                  type="number"
                  min="5"
                  max="50"
                  value={gameSettings.totalRounds}
                  onChange={(e) => setGameSettings(prev => ({ ...prev, totalRounds: parseInt(e.target.value) }))}
                  className="w-full px-4 py-3 border-2 border-patina/40 rounded-lg bg-victorian-cream/80 text-victorian-brown font-sherlock text-xl text-center font-bold focus:ring-2 focus:ring-patina focus:border-patina"
                />
                <div className="absolute right-3 top-3 text-patina">🔄</div>
              </div>
            </div>

            <div className="p-6 bg-victorian-parchment/90 rounded-lg border-2 border-patina/40 steampunk-shadow">
              <label className="flex items-center justify-between cursor-pointer">
                <div>
                  <span className="font-sherlock text-lg font-bold text-victorian-brown">Dampfklänge</span>
                  <span className="font-body text-sm text-victorian-brown/70 block mt-1">Mechanische Geräusche</span>
                </div>
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={gameSettings.soundEnabled}
                    onChange={(e) => setGameSettings(prev => ({ ...prev, soundEnabled: e.target.checked }))}
                    className="w-8 h-8 rounded-lg border-2 border-patina checked:bg-patina checked:border-patina focus:ring-2 focus:ring-patina/50"
                  />
                  <div className="absolute inset-0 pointer-events-none">
                    {gameSettings.soundEnabled && (
                      <div className="w-full h-full flex items-center justify-center text-white text-lg">🔊</div>
                    )}
                    {!gameSettings.soundEnabled && (
                      <div className="w-full h-full flex items-center justify-center text-patina text-lg">🔇</div>
                    )}
                  </div>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Victorian Start Button */}
        <div className="text-center space-y-4">
          {/* Decorative divider before button */}
          <div className="flex justify-center items-center space-x-6 mb-6">
            <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-brass to-copper"></div>
            <div className="flex space-x-2">
              <div className="w-3 h-3 border border-brass rotate-45 bg-copper/20"></div>
              <div className="w-3 h-3 border border-brass rotate-45 bg-brass/20"></div>
              <div className="w-3 h-3 border border-brass rotate-45 bg-copper/20"></div>
            </div>
            <div className="w-24 h-0.5 bg-gradient-to-l from-transparent via-brass to-copper"></div>
          </div>
          
          <button
            onClick={startGame}
            disabled={categories.filter(cat => cat.name.trim()).length < 3}
            className={`steampunk-btn font-sherlock text-2xl px-16 py-8 rounded-xl transform transition-all duration-300 ${
              categories.filter(cat => cat.name.trim()).length < 3
                ? 'opacity-50 cursor-not-allowed'
                : 'hover:scale-105 hover:shadow-2xl'
            }`}
          >
            <div className="flex items-center space-x-4">
              <div className="text-3xl">🎯</div>
              <span className="text-victorian-brown font-bold">Mindspinner starten</span>
              <div className="text-3xl">⚡</div>
            </div>
          </button>
          
          {categories.filter(cat => cat.name.trim()).length < 3 && (
            <div className="p-4 bg-rust-orange/20 border-2 border-rust-orange/50 rounded-lg">
              <p className="text-rust-orange font-body font-semibold">
                🔧 Mindestens 3 Rad-Segmente erforderlich für den Betrieb des Mechanismus
              </p>
            </div>
          )}
          
          {categories.filter(cat => cat.name.trim()).length >= 3 && (
            <div className="text-victorian-brown/60 font-body italic text-sm">
              ⚙️ Alle Systeme bereit - Der Mindspinner wartet auf Aktivierung ⚙️
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ConfigScreen