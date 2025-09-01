import { useRef, useEffect } from 'react'
import { useGameStore } from '../../stores/gameStore'
import { useNavigate } from 'react-router-dom'
import SpinWheel from '../SpinWheel/SpinWheel'
import Timer from '../Timer/Timer'
import EffectOverlay from '../EffectOverlay/EffectOverlay'

const GameScreen = () => {
  const { 
    gameConfig, 
    currentRound, 
    currentCategory,
    currentSpecialEffect,
    resetGame,
    gameStats,
    timerActive,
    isSpinning
  } = useGameStore()
  const navigate = useNavigate()
  const spinWheelRef = useRef(null)

  // Validate gameConfig - if invalid, clear and redirect
  if (!gameConfig || !gameConfig.categories || !Array.isArray(gameConfig.categories) || gameConfig.categories.length === 0) {
    // Clear invalid gameConfig from localStorage
    useGameStore.getState().setGameConfig(null)
    navigate('/')
    return null
  }


  const handleResetGame = () => {
    resetGame()
    navigate('/')
  }

  const isGameComplete = currentRound > gameConfig.gameSettings.totalRounds

  // Keyboard event handler for spacebar to spin wheel
  useEffect(() => {
    // Only when no special effect is active, not spinning, and game not complete
    if (currentSpecialEffect || isSpinning || isGameComplete) return
    
    const handleKeyPress = (e) => {
      if (e.code === 'Space') {
        e.preventDefault() // Prevents page scrolling
        spinWheelRef.current?.spin()
      }
    }
    
    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [currentSpecialEffect, isSpinning, isGameComplete])

  return (
    <div className="w-full min-h-screen px-2 md:px-4">
      {!isGameComplete ? (
        <div className="h-full">
          {/* Responsive Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-6 h-full py-3 md:py-6">
            
            {/* Left Sidebar - Navigation & Stats */}
            <div className="lg:col-span-1 xl:col-span-1 space-y-3">
              {/* Compact Navigation */}
              <div className="victorian-card rounded-lg p-3 steampunk-shadow">
                <div className="flex lg:flex-col gap-2">
                  <button
                    onClick={handleResetGame}
                    className="steampunk-btn text-xs px-3 py-2 rounded flex-1 lg:w-full transform transition-all duration-200 hover:scale-105"
                  >
                    <div className="flex items-center justify-center space-x-1">
                      <span>🔄</span>
                      <span className="font-sherlock text-victorian-brown font-bold">Zurück</span>
                    </div>
                  </button>
                  
                  {/* Mindspinner Button */}
                  <button
                    onClick={() => spinWheelRef.current?.spin()}
                    disabled={isSpinning}
                    className={`steampunk-btn text-xs px-3 py-2 rounded flex-1 lg:w-full transform transition-all duration-200 ${
                      isSpinning 
                        ? 'opacity-70 cursor-not-allowed animate-pulse' 
                        : 'hover:scale-105'
                    }`}
                  >
                    {isSpinning ? (
                      <div className="flex items-center justify-center space-x-1">
                        <div className="w-3 h-3 border-2 border-victorian-brown border-t-transparent rounded-full animate-spin"></div>
                        <span className="font-sherlock text-victorian-brown font-bold">Dreht...</span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center space-x-1">
                        <span>⚙</span>
                        <span className="font-sherlock text-victorian-brown font-bold">Drehen</span>
                      </div>
                    )}
                  </button>
                  
                  <div className="text-center flex-1 lg:w-full">
                    <div className="font-sherlock text-sm font-bold text-brass">
                      Runde {currentRound}/{gameConfig.gameSettings.totalRounds}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Categories Stats - Compact */}
              <div className="victorian-card rounded-lg p-3 steampunk-shadow">
                <h4 className="font-sherlock text-sm font-bold text-victorian-brown mb-2 flex items-center">
                  <span className="mr-1">⚙️</span> Segmente
                </h4>
                <div className="space-y-1 max-h-32 overflow-y-auto text-xs">
                  {gameConfig.categories.slice(0, 6).map(category => (
                    <div key={category.id} className="flex justify-between items-center">
                      <span className="text-victorian-brown/90 truncate">
                        {category.name.length > 10 ? category.name.slice(0, 10) + '...' : category.name}
                      </span>
                      <span className="font-bold text-victorian-brown">
                        {gameStats.categoriesHit[category.id] || 0}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Special Effects Stats - Compact */}
              <div className="victorian-card rounded-lg p-3 steampunk-shadow">
                <h4 className="font-sherlock text-sm font-bold text-victorian-brown mb-2 flex items-center">
                  <span className="mr-1">🔧</span> Mechanik
                </h4>
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="text-victorian-brown/90">✌️ Punktedoppelung</span>
                    <span className="font-bold text-victorian-brown">
                      {gameStats.specialEffectsTriggered.doublePoints || 0}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-victorian-brown/90">🔥 Risiko</span>
                    <span className="font-bold text-victorian-brown">
                      {gameStats.specialEffectsTriggered.risk || 0}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-victorian-brown/90">🔄 Team-Wechsel</span>
                    <span className="font-bold text-victorian-brown">
                      {gameStats.specialEffectsTriggered.teamSwap || 0}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-victorian-brown/90">🔍 Enthüllung</span>
                    <span className="font-bold text-victorian-brown">
                      {gameStats.specialEffectsTriggered.reveal || 0}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Center Column - Spin Wheel */}
            <div className="lg:col-span-2 xl:col-span-3 flex flex-col items-center justify-center order-first lg:order-none min-h-96">
              <div className="w-full h-full flex items-center justify-center">
                <SpinWheel ref={spinWheelRef} />
              </div>
            </div>

            {/* Right Sidebar - Timer & Effects */}
            <div className="lg:col-span-1 xl:col-span-1 space-y-3 order-last">
              {/* Timer */}
              {(timerActive || currentCategory) && (
                <div className="victorian-card rounded-lg p-3 steampunk-shadow text-center">
                  <h4 className="font-sherlock text-sm font-bold text-victorian-brown mb-2 flex items-center justify-center">
                    <span className="mr-1">⏰</span> Chronometer
                  </h4>
                  <Timer />
                </div>
              )}

              {/* Current Special Effect */}
              {currentSpecialEffect && (
                <div className="vintage-paper rounded-lg p-4 sherlock-shadow">
                  <h4 className="font-sherlock text-lg font-bold text-sherlock-dark mb-3">
                    ⚡ Aktiver Effekt
                  </h4>
                  <div className="text-center p-4 bg-sherlock-gold/20 rounded-lg">
                    <div className="text-2xl mb-2">
                      {currentSpecialEffect.type === 'doublePoints' && '✨'}
                      {currentSpecialEffect.type === 'risk' && '❌'}
                      {currentSpecialEffect.type === 'teamSwap' && '🔄'}
                      {currentSpecialEffect.type === 'reveal' && '📝'}
                    </div>
                    <div className="font-bold text-sherlock-dark">
                      {currentSpecialEffect.name}
                    </div>
                    <div className="text-sm text-sherlock-dark/70 mt-1">
                      {currentSpecialEffect.probability}% Wahrscheinlichkeit
                    </div>
                  </div>
                </div>
              )}

              {/* Victorian Instructions */}
              <div className="victorian-card rounded-lg p-4 steampunk-shadow border border-brass/30">
                <h4 className="font-sherlock text-lg font-bold text-brass mb-3 text-center flex items-center justify-center">
                  <span className="mr-2">⚙️</span> 
                  Bedienungsanleitung
                  <span className="ml-2">⚙️</span>
                </h4>
                
                {/* Ornamental divider */}
                <div className="flex justify-center items-center space-x-2 mb-4">
                  <div className="w-8 h-0.5 bg-gradient-to-r from-transparent via-brass to-copper"></div>
                  <div className="w-1.5 h-1.5 border border-brass rotate-45 bg-copper/30"></div>
                  <div className="w-8 h-0.5 bg-gradient-to-l from-transparent via-brass to-copper"></div>
                </div>

                <div className="text-sm text-victorian-brown space-y-3 font-body">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 rounded-full border-2 border-brass flex items-center justify-center bg-copper/20 flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-brass">I</span>
                    </div>
                    <div>
                      <span className="font-semibold text-brass">Mechanismus aktivieren:</span>
                      <br/>
                      <span className="text-victorian-brown/90 italic">Betätigen Sie den "Drehen" Knopf, um das Räderwerk in Gang zu setzen</span>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 rounded-full border-2 border-brass flex items-center justify-center bg-copper/20 flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-brass">II</span>
                    </div>
                    <div>
                      <span className="font-semibold text-brass">Zeitkontrolle:</span>
                      <br/>
                      <span className="text-victorian-brown/90 italic">Wählen Sie die gewünschte Chronometer-Einstellung für die Aufgabe</span>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 rounded-full border-2 border-brass flex items-center justify-center bg-copper/20 flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-brass">III</span>
                    </div>
                    <div>
                      <span className="font-semibold text-brass">Intellektuelle Herausforderung:</span>
                      <br/>
                      <span className="text-victorian-brown/90 italic">Formulieren Sie eine Frage entsprechend der ermittelten Kategorie</span>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 rounded-full border-2 border-brass flex items-center justify-center bg-copper/20 flex-shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-brass">IV</span>
                    </div>
                    <div>
                      <span className="font-semibold text-brass">Fortschreitung:</span>
                      <br/>
                      <span className="text-victorian-brown/90 italic">Wiederholen Sie den Vorgang für die nächste Runde des Experiments</span>
                    </div>
                  </div>
                </div>

                {/* Bottom ornament */}
                <div className="mt-4 text-center">
                  <div className="inline-flex items-center space-x-2 text-brass/60">
                    <span className="text-xs">⚙</span>
                    <span className="font-sherlock text-xs italic">"Ingenium Mechanicum"</span>
                    <span className="text-xs">⚙</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      ) : (
        // Game Complete Screen
        <div className="text-center">
          <div className="vintage-paper rounded-lg p-12 sherlock-shadow max-w-2xl mx-auto">
            <h2 className="font-sherlock text-5xl font-bold text-sherlock-dark mb-6">
              🎉 Spiel Beendet!
            </h2>
            <div className="text-6xl mb-6">🎩</div>
            <p className="text-xl text-sherlock-dark/80 mb-8">
              "Elementary, my dear Watson!" <br/>
              Die Mind Palace Challenge ist abgeschlossen.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="text-center p-4 bg-sherlock-gold/20 rounded-lg">
                <div className="text-2xl font-bold text-sherlock-dark">
                  {gameStats.roundsCompleted}
                </div>
                <div className="text-sm text-sherlock-dark/70">
                  Runden gespielt
                </div>
              </div>
              <div className="text-center p-4 bg-sherlock-gold/20 rounded-lg">
                <div className="text-2xl font-bold text-sherlock-dark">
                  {Object.values(gameStats.specialEffectsTriggered).reduce((a, b) => a + b, 0)}
                </div>
                <div className="text-sm text-sherlock-dark/70">
                  Spezialeffekte
                </div>
              </div>
            </div>

            <button
              onClick={handleResetGame}
              className="btn btn-primary btn-lg font-sherlock text-xl px-12 py-4"
            >
              🔄 Neues Spiel starten
            </button>
          </div>
        </div>
      )}

      {/* Effect Overlay */}
      <EffectOverlay />
    </div>
  )
}

export default GameScreen