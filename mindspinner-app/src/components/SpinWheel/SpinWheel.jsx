import { useEffect, useRef, useState, useMemo, useCallback, forwardRef, useImperativeHandle } from 'react'
import { Stage, Layer, Circle, Wedge, Text, Group } from 'react-konva'
import Konva from 'konva'
import { useGameStore } from '../../stores/gameStore'
import useSoundManager from '../../hooks/useSoundManager'

const SpinWheel = forwardRef(({ width = 700, height = 700 }, ref) => {
  // Helper function to split text into multiple lines for better readability
  const splitText = useCallback((text, maxCharsPerLine = 12) => {
    // Handle very short text
    if (text.length <= maxCharsPerLine) return [text]
    
    const words = text.split(/[\s-&]/).filter(word => word.length > 0)  // Split and remove empty strings
    const lines = []
    let currentLine = ''
    
    words.forEach(word => {
      // Handle very long single words with simple hyphenation
      while (word.length > maxCharsPerLine) {
        const part = word.substring(0, maxCharsPerLine - 1) + '-'
        if (currentLine) {
          lines.push(currentLine)
          currentLine = ''
        }
        lines.push(part)
        word = word.substring(maxCharsPerLine - 1)
      }
      
      // Normal processing for (remaining) word
      const testLine = currentLine + (currentLine ? ' ' : '') + word
      if (testLine.length <= maxCharsPerLine) {
        currentLine = testLine
      } else {
        if (currentLine) lines.push(currentLine)
        currentLine = word
      }
    })
    
    if (currentLine) lines.push(currentLine)
    
    // Limit to maximum 2 lines for better spacing
    if (lines.length > 2) {
      lines[1] = lines[1].substring(0, maxCharsPerLine - 3) + '...'
      return lines.slice(0, 2)
    }
    
    return lines
  }, [])
  
  // Helper function to get adaptive settings based on category count
  const getAdaptiveSettings = useCallback((categoryCount) => {
    if (categoryCount <= 8) {
      return { fontSize: 16, textRadius: 0.75, maxCharsPerLine: 18 }
    } else if (categoryCount <= 12) {
      return { fontSize: 14, textRadius: 0.78, maxCharsPerLine: 15 }
    } else if (categoryCount <= 16) {
      return { fontSize: 12, textRadius: 0.82, maxCharsPerLine: 12 }
    } else if (categoryCount <= 20) {
      return { fontSize: 11, textRadius: 0.85, maxCharsPerLine: 10 }
    } else {
      return { fontSize: 10, textRadius: 0.88, maxCharsPerLine: 8 }
    }
  }, [])

  // Refs
  const stageRef = useRef()
  const wheelRef = useRef()
  
  // Store and hooks
  const { gameConfig, isSpinning, currentCategory, startSpin, stopSpin } = useGameStore()
  const { playSound, stopSound } = useSoundManager()
  const [highlightedIndex, setHighlightedIndex] = useState(0)
  const [wheelAnimationComplete, setWheelAnimationComplete] = useState(true)
  const finishHandledRef = useRef(false) // Guard against multiple onFinish calls
  const tweenRef = useRef(null) // Reference to active Konva Tween
  const spinInitiatedRef = useRef(false) // Prevent multiple spin initiations

  // Constants
  const centerX = width / 2
  const centerY = height / 2
  const radius = Math.min(width, height) / 2 - 20
  
  // Safe categories with validation
  const categories = gameConfig?.categories || []
  
  // Memoized calculations (after categories are defined)
  const segmentAngle = useMemo(() => {
    return categories.length > 0 ? 360 / categories.length : 30
  }, [categories.length])


  // Simple random category selection - no stats access during spinning to avoid counting issues
  const selectRandomCategory = useCallback(() => {
    if (categories.length === 0) return { category: null, index: 0 }
    const randomIndex = Math.floor(Math.random() * categories.length)
    return { category: categories[randomIndex], index: randomIndex }
  }, [categories])

  const handleSpin = useCallback(() => {
    if (categories.length === 0 || !wheelRef.current) return
    
    // CRITICAL GUARD: Prevent multiple animations running simultaneously
    if (tweenRef.current && tweenRef.current.isRunning && tweenRef.current.isRunning()) {
      console.log('⚠️ Animation already running - SKIPPING new handleSpin call')
      return
    }
    
    const wheel = wheelRef.current
    
    // Stop any existing tween before starting new one
    if (tweenRef.current) {
      tweenRef.current.destroy()
      tweenRef.current = null
      console.log('🛑 Stopped previous animation')
    }
    
    // Set animation as not complete when starting spin
    setWheelAnimationComplete(false)
    finishHandledRef.current = false // Reset finish guard for new spin
    console.log('🎡 Wheel animation started - special effects BLOCKED')
    
    // Select random target segment
    const { category: selectedCategory, index: targetIndex } = selectRandomCategory()
    
    // Calculate precise target rotation to land at 12 o'clock (pointer position)
    const spins = 5 + Math.random() * 2
    const currentRotation = wheel.rotation()
    
    // Calculate the center angle of the target segment
    // Segments start at 0° (3 o'clock) and go clockwise
    const segmentCenterAngle = targetIndex * segmentAngle + segmentAngle / 2
    
    // Calculate rotation needed to bring segment center to 270° (12 o'clock/top)
    // We want the segment center to align with the pointer at the top
    const targetRotation = 270 - segmentCenterAngle
    const normalizedTargetRotation = ((targetRotation % 360) + 360) % 360
    const totalRotation = currentRotation + (spins * 360) + normalizedTargetRotation
    
    // Debug logging
    console.log('Target category:', selectedCategory.name, 'Index:', targetIndex)
    console.log('Segment center angle:', segmentCenterAngle)
    console.log('Target rotation:', normalizedTargetRotation)
    
    // Create and start Konva Tween for butter-smooth animation
    const tween = new Konva.Tween({
      node: wheel,
      duration: 6, // 6 seconds for smooth animation
      rotation: totalRotation,
      easing: Konva.Easings.EaseOut, // Built-in easing for natural deceleration
      onFinish: () => {
        // CRITICAL GUARD: Prevent multiple executions of onFinish
        if (finishHandledRef.current) {
          console.log('🚫 onFinish called again - SKIPPING (already handled)')
          return
        }
        
        console.log('✅ onFinish called - FIRST TIME, processing...')
        finishHandledRef.current = true // Mark as handled immediately
        
        // Verify the final position
        const finalRotation = wheel.rotation()
        const normalizedFinalRotation = ((finalRotation % 360) + 360) % 360
        
        // Calculate which segment the pointer is actually pointing at
        // The pointer is at 270° (top), we need to find which segment is there
        const relativeAngle = (270 - normalizedFinalRotation + 360) % 360
        const actualSegmentIndex = Math.floor(relativeAngle / segmentAngle) % categories.length
        
        const actualSelectedCategory = categories[actualSegmentIndex]
        
        console.log('Final rotation:', normalizedFinalRotation)
        console.log('Actual segment index:', actualSegmentIndex)
        console.log('Actual category:', actualSelectedCategory.name)
        
        // CRITICAL: Mark wheel animation as complete FIRST
        setWheelAnimationComplete(true)
        console.log('🛑 Wheel animation COMPLETE - special effects ENABLED')
        
        // OPTIMIZED: Single stopSpin call with or without effect
        // Step 1: Show category for 1000ms before checking special effects
        setTimeout(() => {
          // CRITICAL: Clear wheelAnimating BEFORE triggering special effects
          useGameStore.setState({ wheelAnimating: false })
          console.log('🔓 wheelAnimating cleared - special effects now enabled')
          
          console.log('🎲 Attempting to trigger special effect...')
          // Check for special effect
          const specialEffect = useGameStore.getState().triggerSpecialEffect()
          console.log('🎯 Special effect result:', specialEffect ? specialEffect.name : 'NONE')
          
          // Single stopSpin call with final result (category + effect)
          stopSpin(actualSelectedCategory, specialEffect)
          
          if (specialEffect) {
            // Special effect active - timer will start when popup is clicked
            console.log('⏸️ Special effect active - timer will start after popup click')
          } else {
            // No special effect - start timer after shorter delay
            if (!actualSelectedCategory.isJoker) {
              setTimeout(() => {
                useGameStore.getState().startTimer()
              }, 500)
            }
          }
          
          // Update statistics only once at the very end
          useGameStore.getState().updateStats(actualSelectedCategory, specialEffect)
          
          // Reset spin initiated flag when completely done
          spinInitiatedRef.current = false
          console.log('🏁 Spin sequence completed - ready for next spin')
        }, 1000)
      }
    })
    
    // Store tween reference for potential cleanup
    tweenRef.current = tween
    console.log('🎯 Starting tween animation')
    tween.play()
  }, [categories, selectRandomCategory, segmentAngle])

  // New function to initiate the complete spin sequence
  const initiateSpinSequence = useCallback(() => {
    // Prevent multiple initiations
    if (spinInitiatedRef.current || isSpinning) {
      console.log('⚠️ Spin already initiated or in progress - IGNORING')
      return
    }
    
    console.log('🚀 Initiating spin sequence')
    spinInitiatedRef.current = true
    
    // Start the spin state (this will trigger sound effects)
    startSpin()
    
    // Start the actual wheel animation
    handleSpin()
  }, [isSpinning, startSpin, handleSpin])

  // Expose methods to parent component
  useImperativeHandle(ref, () => ({
    spin: initiateSpinSequence
  }), [initiateSpinSequence])

  // Sound effects only - handleSpin moved to button click
  useEffect(() => {
    if (isSpinning) {
      console.log('🔊 Starting wheel spin sound')
      playSound('wheelSpin')
    } else {
      console.log('🔇 Stopping wheel spin sound')
      stopSound('wheelSpin')
      if (currentCategory) {
        playSound('wheelStop')
      }
    }
  }, [isSpinning, currentCategory, playSound, stopSound])

  // Optimized live highlight update during spinning
  useEffect(() => {
    // Safety check: only run if we have valid categories
    if (!categories || categories.length === 0) {
      return
    }
    
    let animationFrame
    const updateHighlight = () => {
      if (isSpinning && wheelRef.current && categories && categories.length > 0) {
        const wheelRotation = wheelRef.current.rotation()
        const normalizedRotation = ((wheelRotation % 360) + 360) % 360
        const relativeAngle = (270 - normalizedRotation + 360) % 360
        const segmentIndex = Math.floor(relativeAngle / segmentAngle) % categories.length
        setHighlightedIndex(segmentIndex)
        animationFrame = requestAnimationFrame(updateHighlight)
      }
    }
    
    if (isSpinning && categories && categories.length > 0) {
      updateHighlight()
    }
    
    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame)
      }
    }
  }, [isSpinning, categories, segmentAngle])

  // Use local highlighted index instead of calculating from wheel rotation
  const getCurrentSegmentIndex = useCallback(() => {
    return isSpinning ? highlightedIndex : 0
  }, [isSpinning, highlightedIndex])

  // Early return AFTER all hooks (React Rules of Hooks)
  if (!gameConfig?.categories || categories.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-sherlock-gold">Konfiguration laden...</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center w-full">
      <div className="relative flex items-center justify-center max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl">
        {/* Wheel Container */}
        <div className="wheel-container p-3 md:p-4 lg:p-6">
          <Stage 
            width={width} 
            height={height} 
            ref={stageRef}
            scaleX={Math.min(1, (typeof window !== 'undefined' ? Math.min(window.innerWidth * 0.8, 700) : 700) / 700)}
            scaleY={Math.min(1, (typeof window !== 'undefined' ? Math.min(window.innerWidth * 0.8, 700) : 700) / 700)}
            className="block"
          >
            <Layer>
              {/* Outer Ring with Victorian Ornamentation */}
              <Circle
                x={centerX}
                y={centerY}
                radius={radius + 15}
                fill="linear-gradient(45deg, #c9a961 0%, #b87333 50%, #c9a961 100%)"
                stroke="#d4af37"
                strokeWidth={6}
                shadowColor="rgba(61, 40, 23, 0.5)"
                shadowBlur={15}
                shadowOffset={{ x: 3, y: 3 }}
              />
              
              {/* Inner decorative ring */}
              <Circle
                x={centerX}
                y={centerY}
                radius={radius + 5}
                fill="transparent"
                stroke="#b87333"
                strokeWidth={2}
              />
              
              {/* Wheel Background with Victorian pattern */}
              <Circle
                x={centerX}
                y={centerY}
                radius={radius}
                fill="radial-gradient(circle, #1a3a2e 0%, #0f1f19 70%)"
                stroke="#c9a961"
                strokeWidth={3}
                shadowColor="rgba(0,0,0,0.4)"
                shadowBlur={10}
                shadowOffset={{ x: 2, y: 2 }}
              />
              
              {/* Wheel Group for rotation - rotation now controlled by Konva.Tween */}
              <Group
                ref={wheelRef}
                x={centerX}
                y={centerY}
              >
                {/* Victorian Steampunk Segments */}
                {categories.map((category, index) => {
                  const startAngle = index * segmentAngle
                  const isSelected = currentCategory?.id === category.id && !isSpinning
                  const isHighlighted = index === getCurrentSegmentIndex() && isSpinning
                  
                  // Create steampunk color variations
                  const baseColor = category.color || '#1a3a2e'
                  const lighterColor = category.color ? 
                    `color-mix(in srgb, ${category.color} 80%, #c9a961 20%)` : '#2d4f42'
                  
                  return (
                    <Wedge
                      key={`wedge-${category.id}`}
                      angle={segmentAngle}
                      radius={radius - 5}
                      fill={isSelected ? "#c9a961" : isHighlighted ? "#d4af37" : baseColor}
                      stroke={isSelected ? "#d4af37" : isHighlighted ? "#c9a961" : "#b87333"}
                      strokeWidth={isSelected || isHighlighted ? 4 : 3}
                      rotation={startAngle}
                      shadowColor={isSelected ? "#c9a961" : "rgba(61, 40, 23, 0.6)"}
                      shadowBlur={isSelected ? 15 : 8}
                      shadowOffset={{ x: 2, y: 2 }}
                    />
                  )
                })}
                
                {/* Decorative Victorian borders on segments */}
                {categories.map((category, index) => {
                  const startAngle = index * segmentAngle
                  
                  return (
                    <Wedge
                      key={`border-${category.id}`}
                      angle={segmentAngle}
                      radius={radius - 5}
                      innerRadius={radius - 15}
                      fill="transparent"
                      stroke="#b87333"
                      strokeWidth={1}
                      rotation={startAngle}
                      opacity={0.6}
                    />
                  )
                })}
                
                {/* Victorian Category Text - Multi-line Support */}
                {categories.map((category, index) => {
                  const startAngle = index * segmentAngle
                  const adaptiveSettings = getAdaptiveSettings(categories.length)
                  const textRadius = radius * adaptiveSettings.textRadius
                  const angleRad = (startAngle + segmentAngle / 2) * Math.PI / 180
                  const fontSize = adaptiveSettings.fontSize
                  
                  // Split text into lines and join with line breaks for single Text element
                  const textLines = splitText(category.name || `Kategorie ${index + 1}`, adaptiveSettings.maxCharsPerLine)
                  const displayText = textLines.join('\n')  // Einfach mit \n verbinden
                  
                  return (
                    <Text
                      key={`text-${category.id}`}
                      text={displayText}
                      fontSize={fontSize}
                      fontFamily="Playfair Display, serif"
                      fontStyle="bold"
                      fill={category.isJoker ? "#d4af37" : "#faf7f0"}
                      align="center"
                      verticalAlign="middle"
                      x={Math.cos(angleRad) * textRadius}
                      y={Math.sin(angleRad) * textRadius}
                      rotation={startAngle + segmentAngle / 2 + 90}
                      lineHeight={1.2}  // Konva handhabt den Zeilenabstand automatisch und konsistent
                      width={100}  // Feste Breite für konsistentes Text-Wrapping
                      offsetX={50}  // Halbe Breite für perfekte Zentrierung
                      offsetY={fontSize}  // Einfache vertikale Zentrierung
                      shadowColor="rgba(61, 40, 23, 0.8)"
                      shadowBlur={2}
                      shadowOffset={{ x: 1, y: 1 }}
                      strokeWidth={0.8}
                      stroke="rgba(61, 40, 23, 0.6)"
                    />
                  )
                })}
              </Group>
              
              {/* Victorian Mechanical Center Hub */}
              {/* Outer brass ring */}
              <Circle
                x={centerX}
                y={centerY}
                radius={45}
                fill="radial-gradient(circle, #c9a961 0%, #b8860b 70%)"
                stroke="#d4af37"
                strokeWidth={4}
                shadowColor="rgba(61, 40, 23, 0.6)"
                shadowBlur={12}
                shadowOffset={{ x: 3, y: 3 }}
              />
              
              {/* Inner mechanism */}
              <Circle
                x={centerX}
                y={centerY}
                radius={35}
                fill="radial-gradient(circle, #3d2817 0%, #1a3a2e 100%)"
                stroke="#b87333"
                strokeWidth={2}
              />
              
              {/* Central gear teeth effect */}
              {Array.from({ length: 12 }, (_, i) => {
                const angle = (i * 30) * Math.PI / 180
                return (
                  <Circle
                    key={`gear-tooth-${i}`}
                    x={centerX + Math.cos(angle) * 40}
                    y={centerY + Math.sin(angle) * 40}
                    radius={3}
                    fill="#c9a961"
                    stroke="#d4af37"
                    strokeWidth={1}
                  />
                )
              })}
              
              {/* Center mechanism with mini logo */}
              <Circle
                x={centerX}
                y={centerY}
                radius={20}
                fill="radial-gradient(circle, #b87333 0%, #8b6239 100%)"
                stroke="#c9a961"
                strokeWidth={2}
                shadowColor="rgba(0,0,0,0.6)"
                shadowBlur={6}
                shadowOffset={{ x: 1, y: 1 }}
              />
              
              {/* Victorian ornament in center */}
              <Text
                x={centerX}
                y={centerY}
                text="⚙"
                fontSize={20}
                fill="#d4af37"
                align="center"
                verticalAlign="middle"
                offsetX={10}
                offsetY={10}
                shadowColor="rgba(61, 40, 23, 0.8)"
                shadowBlur={2}
                shadowOffset={{ x: 1, y: 1 }}
              />
            </Layer>
          </Stage>
        </div>
        
        {/* Victorian Mechanical Pointer */}
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-10">
          {/* Decorative mounting bracket */}
          <div className="flex flex-col items-center">
            <div className="w-12 h-8 bg-gradient-to-b from-brass to-brass-dark rounded-t-full border-2 border-copper shadow-lg relative">
              {/* Decorative rivets */}
              <div className="absolute top-2 left-2 w-2 h-2 bg-copper rounded-full"></div>
              <div className="absolute top-2 right-2 w-2 h-2 bg-copper rounded-full"></div>
              <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-copper rounded-full"></div>
            </div>
            
            {/* Main pointer */}
            <div className="relative">
              <div className="w-0 h-0 border-l-[18px] border-r-[18px] border-t-[45px] border-l-transparent border-r-transparent border-t-brass drop-shadow-xl"></div>
              {/* Pointer outline */}
              <div className="absolute -top-[45px] left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[20px] border-r-[20px] border-t-[47px] border-l-transparent border-r-transparent border-t-copper opacity-50"></div>
              
              {/* Decorative gear at tip */}
              <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 border-2 border-copper rounded-full bg-brass flex items-center justify-center">
                <div className="w-1 h-1 bg-copper rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>


      {/* Victorian Result Display */}
      {currentCategory && !isSpinning && (
        <div className="mt-4 text-center">
          <div className="victorian-card py-4 px-8 max-w-lg mx-auto">
            <h3 className="font-sherlock text-2xl font-bold text-victorian-brown mb-2">
              Das Rad hat entschieden:
            </h3>
            
            <div className="relative">
              <div 
                className="inline-block px-10 py-5 rounded-lg text-white font-bold text-xl shadow-xl border-3 border-brass"
                style={{ 
                  backgroundColor: currentCategory.color,
                  boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.2), 0 8px 20px rgba(61, 40, 23, 0.3)'
                }}
              >
                {currentCategory.name}
              </div>
              
              {/* Decorative corner ornaments */}
              <div className="absolute -top-2 -left-2 w-4 h-4 border-2 border-brass rotate-45 bg-copper/30"></div>
              <div className="absolute -top-2 -right-2 w-4 h-4 border-2 border-brass rotate-45 bg-copper/30"></div>
              <div className="absolute -bottom-2 -left-2 w-4 h-4 border-2 border-brass rotate-45 bg-copper/30"></div>
              <div className="absolute -bottom-2 -right-2 w-4 h-4 border-2 border-brass rotate-45 bg-copper/30"></div>
            </div>
            
            {currentCategory.isJoker && (
              <div className="mt-2 p-3 bg-brass/20 rounded-lg border border-brass/40">
                <p className="text-victorian-brown font-body text-sm italic">
                  🎭 Joker-Kategorie! Das Team darf die Herausforderung selbst bestimmen!
                </p>
              </div>
            )}
            
            {/* Victorian flourish */}
            <div className="mt-2 flex justify-center">
              <div className="flex items-center space-x-2 text-brass/70">
                <span>⚜</span>
                <span className="font-body italic text-sm">Mechanicum Decretum</span>
                <span>⚜</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
})

SpinWheel.displayName = 'SpinWheel'

export default SpinWheel