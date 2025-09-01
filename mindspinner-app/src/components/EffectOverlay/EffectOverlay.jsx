import { useEffect, useState } from 'react'
import { useGameStore } from '../../stores/gameStore'
import useSoundManager from '../../hooks/useSoundManager'

const EFFECT_CONFIG = {
  doublePoints: {
    icon: '✌️',
    title: 'Punktedoppelung!',
    description: 'Diese Frage zählt doppelte Punkte.',
    bgColor: 'from-brass to-brass-dark',
    textColor: 'text-victorian-brown',
    borderColor: 'border-brass',
    accentColor: 'brass'
  },
  risk: {
    icon: '🔥',
    title: 'Risiko!',
    description: 'Bei falscher Antwort gibt es Punkteabzug!',
    bgColor: 'from-rust-orange to-red-900',
    textColor: 'text-victorian-brown',
    borderColor: 'border-rust-orange',
    accentColor: 'rust-orange'
  },
  teamSwap: {
    icon: '🔄',
    title: 'Team-Wechsel!',
    description: 'Die Frage muss an ein anderes Team weitergeben werden!',
    bgColor: 'from-patina to-patina-dark',
    textColor: 'text-victorian-brown',
    borderColor: 'border-patina',
    accentColor: 'patina'
  },
  reveal: {
    icon: '🔍',
    title: 'Enthüllung!',
    description: 'Alle Teams antworten gleichzeitig auf die Frage!',
    bgColor: 'from-copper to-copper-dark',
    textColor: 'text-victorian-brown',
    borderColor: 'border-copper',
    accentColor: 'copper'
  }
}

const EffectOverlay = () => {
  const { currentSpecialEffect, currentCategory, dismissSpecialEffect } = useGameStore()
  const { playSound } = useSoundManager()
  const [isVisible, setIsVisible] = useState(false)
  const [shouldRender, setShouldRender] = useState(false)
  
  const handleClose = () => {
    console.log('👆 Special effect popup clicked - dismissing and starting timer')
    setIsVisible(false)
    
    // Immediately dismiss the special effect to prevent it from reappearing
    dismissSpecialEffect()
    
    setTimeout(() => {
      setShouldRender(false)
    }, 500)
  }

  useEffect(() => {
    if (currentSpecialEffect) {
      // Increase delay to ensure wheel has stopped and effect is ready
      const showTimer = setTimeout(() => {
        setShouldRender(true)
        playSound('specialEffect') // Play sound when effect appears
        setTimeout(() => setIsVisible(true), 200)
        
        // NO AUTO-HIDE: Popup stays visible until clicked
        console.log('✨ Special effect popup shown - waiting for user click')
      }, 300) // Increased delay to prevent rapid state changes
      
      return () => clearTimeout(showTimer)
    } else {
      setIsVisible(false)
      setTimeout(() => setShouldRender(false), 500)
    }
  }, [currentSpecialEffect, playSound])

  // Keyboard event handler for spacebar
  useEffect(() => {
    if (!shouldRender || !currentSpecialEffect) return
    
    const handleKeyPress = (e) => {
      if (e.code === 'Space') {
        e.preventDefault() // Prevents page scrolling
        handleClose()
      }
    }
    
    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [shouldRender, currentSpecialEffect])

  if (!shouldRender || !currentSpecialEffect) {
    return null
  }

  const config = EFFECT_CONFIG[currentSpecialEffect.type]
  
  if (!config) {
    return null
  }

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center transition-all duration-500 cursor-pointer ${
        isVisible ? 'opacity-100 backdrop-blur-sm' : 'opacity-0'
      }`}
      onClick={handleClose}
    >
      {/* Victorian Backdrop with Steam */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-victorian-darkGreen/40 to-black/70">
        {/* Steam clouds */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full animate-pulse"></div>
          <div className="absolute bottom-32 right-20 w-24 h-24 bg-white/10 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/10 rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
        </div>
      </div>
      
      {/* Victorian Mechanical Effect Panel */}
      <div className={`relative transform transition-all duration-500 ${
        isVisible ? 'scale-100 translate-y-0' : 'scale-75 translate-y-8'
      }`}>
        
        {/* Main Victorian Panel */}
        <div className="relative max-w-lg mx-4 w-full">
          {/* Ornamental outer frame */}
          <div className="absolute -inset-2 md:-inset-4 border-2 md:border-4 border-brass/40 rounded-xl"></div>
          <div className="absolute -inset-1 md:-inset-2 border-2 border-copper/30 rounded-lg"></div>
          
          <div className={`victorian-card bg-gradient-to-br ${config.bgColor} p-6 md:p-8 lg:p-10 rounded-xl steampunk-shadow relative overflow-hidden`}>
            
            {/* Victorian Decorative Corner Elements */}
            <div className="absolute top-3 left-3 w-8 h-8 border-l-4 border-t-4 border-brass/60"></div>
            <div className="absolute top-3 right-3 w-8 h-8 border-r-4 border-t-4 border-brass/60"></div>
            <div className="absolute bottom-3 left-3 w-8 h-8 border-l-4 border-b-4 border-brass/60"></div>
            <div className="absolute bottom-3 right-3 w-8 h-8 border-r-4 border-b-4 border-brass/60"></div>
            
            {/* Mechanical Gear Decorations */}
            <div className="absolute top-6 left-6 w-6 h-6 border-2 border-copper rounded-full animate-spin opacity-60" style={{animationDuration: '8s'}}>
              <div className="absolute inset-1 w-1 h-1 bg-copper rounded-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
            </div>
            <div className="absolute bottom-6 right-6 w-4 h-4 border border-brass rounded-full animate-spin opacity-50" style={{animationDuration: '6s', animationDirection: 'reverse'}}>
              <div className="absolute inset-0.5 w-0.5 h-0.5 bg-brass rounded-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
            </div>
            
            {/* Steam pipes background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-1/4 w-1 h-full bg-gradient-to-b from-transparent via-white to-transparent"></div>
              <div className="absolute top-0 right-1/3 w-0.5 h-full bg-gradient-to-b from-transparent via-white to-transparent"></div>
              <div className="absolute left-0 top-1/3 w-full h-1 bg-gradient-to-r from-transparent via-white to-transparent"></div>
            </div>

            {/* Content */}
            <div className="relative text-center">
              {/* Mechanical Icon with Glow */}
              <div className="relative mb-4 md:mb-6">
                <div className="text-6xl md:text-7xl lg:text-8xl animate-pulse" style={{
                  filter: 'drop-shadow(0 0 20px rgba(201, 169, 97, 0.8))',
                  textShadow: '0 0 20px rgba(201, 169, 97, 0.6)'
                }}>
                  {config.icon}
                </div>
                {/* Icon border effect */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 md:w-24 md:h-24 border-2 border-brass/30 rounded-full animate-pulse"></div>
                </div>
              </div>
              
              {/* Victorian Title */}
              <h2 className={`font-sherlock text-2xl md:text-3xl lg:text-4xl font-bold ${config.textColor} mb-4 md:mb-6`}>
                {config.title}
              </h2>
              
              {/* Description with Victorian styling */}
              <p className={`${config.textColor} text-base md:text-lg font-body font-semibold mb-6 md:mb-8 leading-relaxed px-2 md:px-4`}>
                {config.description}
              </p>
              
              {/* Ornamental divider */}
              <div className="flex items-center justify-center mb-6">
                <div className="w-8 h-8 border-2 border-brass rounded-full flex items-center justify-center mr-4">
                  <div className="w-2 h-2 bg-brass rounded-full"></div>
                </div>
                <div className="h-0.5 w-20 bg-gradient-to-r from-transparent via-brass to-transparent"></div>
                <div className="w-8 h-8 border-2 border-brass rounded-full flex items-center justify-center ml-4">
                  <div className="w-2 h-2 bg-brass rounded-full"></div>
                </div>
              </div>
              
              {/* Mechanical counter */}
              <div className={`${config.textColor} font-sherlock text-lg font-bold mb-4`}>
                Mechanismus-Kapazität: {currentSpecialEffect.count}x verfügbar
              </div>
              
              {/* Victorian click hint */}
              <div className={`${config.textColor} font-body text-sm opacity-75 italic`}>
                Betätige den Mechanismus durch Berührung
              </div>
            </div>

            {/* Animated Victorian border glow */}
            <div className={`absolute inset-0 rounded-xl animate-pulse border-4 ${config.borderColor}/40`}></div>
            
            {/* Steam vents */}
            <div className="absolute top-4 right-8 w-2 h-2 bg-white/60 rounded-full animate-ping"></div>
            <div className="absolute top-8 right-4 w-1 h-1 bg-white/40 rounded-full animate-ping" style={{animationDelay: '0.5s'}}></div>
          </div>

          {/* Victorian drop shadow */}
          <div className="absolute inset-0 bg-gradient-to-br from-brass/30 to-copper/20 rounded-xl transform translate-x-3 translate-y-3 -z-10"></div>
        </div>

        {/* Mechanical Sparks Effect */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-1 h-1 bg-${config.accentColor} rounded-full animate-ping`}
              style={{
                left: `${15 + i * 6}%`,
                top: `${10 + (i % 4) * 20}%`,
                animationDelay: `${i * 0.3}s`,
                animationDuration: '1.5s',
                opacity: 0.8
              }}
            ></div>
          ))}
        </div>
        
        {/* Floating gears */}
        <div className="absolute -top-8 -right-8 w-12 h-12 border-4 border-brass/40 rounded-full animate-spin opacity-30" style={{animationDuration: '10s'}}>
          <div className="absolute inset-2 w-2 h-2 bg-brass/60 rounded-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
        </div>
        <div className="absolute -bottom-6 -left-6 w-8 h-8 border-2 border-copper/40 rounded-full animate-spin opacity-40" style={{animationDuration: '8s', animationDirection: 'reverse'}}>
          <div className="absolute inset-1 w-1 h-1 bg-copper/60 rounded-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
        </div>
      </div>
    </div>
  )
}

export default EffectOverlay