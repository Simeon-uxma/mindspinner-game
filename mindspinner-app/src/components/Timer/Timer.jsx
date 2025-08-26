import { useEffect } from 'react'
import { useGameStore } from '../../stores/gameStore'
import useSoundManager from '../../hooks/useSoundManager'

const Timer = () => {
  const { timerActive, timeLeft, updateTimer, stopTimer, gameConfig } = useGameStore()
  const { playSound } = useSoundManager()

  useEffect(() => {
    let interval
    
    if (timerActive && timeLeft > 0) {
      interval = setInterval(() => {
        const nextTime = timeLeft - 1
        updateTimer(nextTime)
        
        // Play sound effects
        if (nextTime <= 3 && nextTime > 0) {
          playSound('timerWarning')
        } else if (nextTime > 3) {
          playSound('timerTick', { volume: 0.2 })
        }
      }, 1000)
    } else if (timeLeft === 0 && timerActive) {
      stopTimer()
    }

    return () => clearInterval(interval)
  }, [timerActive, timeLeft, updateTimer, stopTimer, playSound])

  if (!timerActive && timeLeft === 0) {
    return null
  }

  const maxTime = gameConfig?.gameSettings?.timerDuration || 20
  const percentage = (timeLeft / maxTime) * 100
  const isWarning = timeLeft <= 5
  const isCritical = timeLeft <= 3

  return (
    <div className="flex flex-col items-center">
      {/* Victorian Pocket Watch Design */}
      <div className="relative">
        {/* Outer Ornamental Frame */}
        <div className="absolute -inset-4 rounded-full">
          <div className="w-full h-full border-4 border-brass/30 rounded-full"></div>
          <div className="absolute inset-2 border-2 border-copper/20 rounded-full"></div>
        </div>
        
        {/* Main Watch Body */}
        <div className={`w-40 h-40 sm:w-44 sm:h-44 md:w-48 md:h-48 rounded-full border-4 md:border-8 ${
          isCritical ? 'border-rust-orange animate-pulse' : 
          isWarning ? 'border-brass' : 'border-brass'
        } bg-gradient-to-br from-victorian-brown to-victorian-darkGreen steampunk-shadow relative`}>
          
          {/* Decorative Rivets */}
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-copper rounded-full border border-brass"
              style={{
                top: '10px',
                left: '50%',
                transformOrigin: '50% 86px',
                transform: `translateX(-50%) rotate(${i * 45}deg)`
              }}
            />
          ))}
          
          {/* Inner Watch Face */}
          <div className="absolute inset-3 rounded-full bg-gradient-to-br from-victorian-parchment to-victorian-cream border-3 border-brass/60 flex items-center justify-center shadow-inner">
            
            {/* Roman Numerals */}
            {['XII', 'III', 'VI', 'IX'].map((numeral, i) => (
              <div
                key={i}
                className="absolute font-sherlock text-lg font-bold text-victorian-brown"
                style={{
                  top: i === 0 ? '8px' : i === 2 ? 'auto' : '50%',
                  bottom: i === 2 ? '8px' : 'auto',
                  left: i === 1 ? 'auto' : i === 3 ? '8px' : '50%',
                  right: i === 1 ? '8px' : 'auto',
                  transform: i === 0 || i === 2 ? 'translateX(-50%)' : i === 1 || i === 3 ? 'translateY(-50%)' : 'none'
                }}
              >
                {numeral}
              </div>
            ))}
            
            {/* Time Display */}
            <div className="text-center relative z-20">
              <div className={`font-sherlock text-5xl md:text-6xl lg:text-7xl font-black ${
                isCritical ? 'text-rust-orange animate-pulse' :
                isWarning ? 'text-brass' : 'text-victorian-brown'
              }`} style={{
                textShadow: '2px 2px 4px rgba(61, 40, 23, 0.8), -1px -1px 2px rgba(244, 240, 232, 0.8)'
              }}>
                {timeLeft}
              </div>
              <div className="text-xs text-victorian-brown/70 font-sherlock font-semibold tracking-wider mt-1">
                TEMPUS
              </div>
            </div>

            {/* Victorian Clock Hands */}
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Minute Hand - Victorian Style */}
              <div 
                className="absolute w-full h-full"
                style={{
                  transform: `rotate(${(360 * (maxTime - timeLeft)) / maxTime}deg)`,
                  transition: 'transform 1s ease-in-out'
                }}
              >
                <div className="absolute top-3 left-1/2 transform -translate-x-1/2" style={{ height: '35%' }}>
                  <div className="w-1 h-full bg-gradient-to-t from-victorian-brown to-brass shadow-lg relative">
                    {/* Ornamental tip */}
                    <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-brass rotate-45 border border-copper"></div>
                  </div>
                </div>
              </div>
              
              {/* Hour Hand - Shorter, Victorian Style */}
              <div className="absolute w-full h-full"
                   style={{
                     transform: `rotate(${(30 * (maxTime - timeLeft)) / maxTime}deg)`,
                     transition: 'transform 1s ease-in-out'
                   }}>
                <div className="absolute top-6 left-1/2 transform -translate-x-1/2" style={{ height: '20%' }}>
                  <div className="w-1.5 h-full bg-gradient-to-t from-victorian-brown to-copper shadow-md relative">
                    {/* Ornamental tip */}
                    <div className="absolute -top-0.5 left-1/2 transform -translate-x-1/2 w-1.5 h-1.5 bg-copper rotate-45"></div>
                  </div>
                </div>
              </div>
              
              {/* Ornamental Center Hub */}
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-brass to-copper absolute border-2 border-victorian-brown shadow-lg z-10 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-victorian-brown"></div>
              </div>
              
              {/* Victorian Hour Markers */}
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className="absolute"
                  style={{
                    top: '4px',
                    left: '50%',
                    transformOrigin: '50% 90px',
                    transform: `translateX(-50%) rotate(${i * 30}deg)`
                  }}
                >
                  <div className={`w-0.5 bg-brass/80 ${i % 3 === 0 ? 'h-3' : 'h-2'}`}></div>
                </div>
              ))}
            </div>
          </div>

          {/* Victorian Pocket Watch Chain */}
          <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center">
            <div className="w-4 h-4 border-2 border-brass rounded-full bg-copper flex items-center justify-center">
              <div className="w-1 h-1 bg-brass rounded-full"></div>
            </div>
            <div className="w-1 h-4 bg-gradient-to-b from-brass to-copper rounded-full shadow-md"></div>
            <div className="w-2 h-2 border border-brass rounded-full bg-copper -mt-0.5"></div>
            <div className="w-0.5 h-3 bg-brass rounded-full -mt-0.5"></div>
          </div>
          
          {/* Steam Vents (decorative) */}
          <div className="absolute top-2 right-4 w-1 h-1 bg-patina rounded-full opacity-60"></div>
          <div className="absolute top-4 right-2 w-1 h-1 bg-patina rounded-full opacity-40"></div>
          <div className="absolute bottom-4 left-2 w-1 h-1 bg-patina rounded-full opacity-50"></div>
        </div>

        {/* Victorian Progress Ring with Gears */}
        <div className="absolute inset-0 rounded-full">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
            {/* Background Ring */}
            <circle
              cx="80"
              cy="80"
              r="74"
              stroke="rgba(201, 169, 97, 0.2)"
              strokeWidth="6"
              fill="none"
            />
            {/* Progress Ring */}
            <circle
              cx="80"
              cy="80"
              r="74"
              stroke={isCritical ? "#b7410e" : isWarning ? "#c9a961" : "#c9a961"}
              strokeWidth="6"
              fill="none"
              strokeDasharray="465"
              strokeDashoffset={465 - (465 * percentage) / 100}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-linear"
              style={{
                filter: isCritical ? 'drop-shadow(0 0 8px #b7410e)' : 'drop-shadow(0 0 4px #c9a961)'
              }}
            />
          </svg>
          
          {/* Decorative Progress Gears */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1">
            <div className={`w-4 h-4 border-2 rounded-full flex items-center justify-center ${
              percentage > 90 ? 'border-brass bg-brass/20 animate-spin' : 'border-brass/40 bg-transparent'
            }`} style={{animationDuration: '3s'}}>
              <div className="w-1 h-1 bg-brass rounded-full"></div>
            </div>
          </div>
          
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1">
            <div className={`w-3 h-3 border border-copper rounded-full flex items-center justify-center ${
              percentage > 50 ? 'bg-copper/20 animate-spin' : 'bg-transparent'
            }`} style={{animationDuration: '2s', animationDirection: 'reverse'}}>
              <div className="w-0.5 h-0.5 bg-copper rounded-full"></div>
            </div>
          </div>
        </div>
      </div>


      {/* Victorian Timer Status */}
      <div className="mt-6 text-center">
        <div className={`font-sherlock text-xl font-bold ${
          isCritical ? 'text-rust-orange drop-shadow-lg animate-pulse' :
          isWarning ? 'text-brass drop-shadow-lg' : 'text-brass drop-shadow-md'
        }`}>
          {isCritical ? '🔥 DAMPFKESSEL ÜBERHITZT!' :
           isWarning ? '⚙️ Mechanismus unter Druck!' : '⏰ Wähle den Schwierigkeitsgrad'}
        </div>
        
        <div className="text-white/90 text-sm mt-2 font-body italic">
          {isCritical ? 'Kritische Systemüberlastung!' :
           isWarning ? 'Dampfdruck erreicht gefährliche Werte' : 'Bestimme die Komplexität der Herausforderung'}
        </div>
      </div>

      {/* Victorian Difficulty Selection - Simplified */}
      <div className="mt-4 flex flex-col sm:flex-row gap-2 w-full max-w-md mx-auto">
        <button className="steampunk-btn px-4 py-3 rounded-lg flex-1 bg-gradient-to-b from-patina-light to-patina border-2 border-patina-dark hover:scale-105 transition-transform">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-6 h-6 rounded-full bg-patina border border-patina-dark flex items-center justify-center">
              <span className="font-sherlock text-sm font-bold text-white">1</span>
            </div>
            <div className="text-center">
              <div className="font-sherlock text-sm font-bold text-white">Einfach</div>
            </div>
          </div>
        </button>
        
        <button className="steampunk-btn px-4 py-3 rounded-lg flex-1 bg-gradient-to-b from-brass to-brass-dark border-2 border-copper hover:scale-105 transition-transform">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-6 h-6 rounded-full bg-brass border border-copper flex items-center justify-center">
              <span className="font-sherlock text-sm font-bold text-victorian-brown">2</span>
            </div>
            <div className="text-center">
              <div className="font-sherlock text-sm font-bold text-victorian-brown">Normal</div>
            </div>
          </div>
        </button>
        
        <button className="steampunk-btn px-4 py-3 rounded-lg flex-1 bg-gradient-to-b from-rust-orange to-red-900 border-2 border-red-800 hover:scale-105 transition-transform">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-6 h-6 rounded-full bg-rust-orange border border-red-800 flex items-center justify-center">
              <span className="font-sherlock text-sm font-bold text-white">3</span>
            </div>
            <div className="text-center">
              <div className="font-sherlock text-sm font-bold text-white">Schwer</div>
            </div>
          </div>
        </button>
      </div>
    </div>
  )
}

export default Timer