import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useGameStore = create(
  persist(
    (set, get) => ({
      // Game Configuration
      gameConfig: null,
      setGameConfig: (config) => {
        set({ 
          gameConfig: config,
          // Clear any previous game state when setting new config
          currentCategory: null,
          currentSpecialEffect: null,
          timerActive: false,
          timeLeft: 0
        })
        // Initialize the special effects pool when config is set
        if (config) {
          console.log('🎮 Game config set, initializing special effects pool...')
          console.log('🧹 Clearing previous game state for fresh start')
          // Remove setTimeout to make initialization synchronous
          get().initializeSpecialEffectsPool()
        }
      },

      // Current Game State
      currentRound: 1,
      isSpinning: false,
      currentCategory: null,
      currentSpecialEffect: null,
      timerActive: false,
      timeLeft: 0,
      roundProcessing: false, // Flag to prevent multiple updates during round processing
      wheelAnimating: false, // Flag to prevent special effects during wheel animation

      // Game Actions
      startSpin: () => set(state => ({ 
        isSpinning: true,
        roundProcessing: true, // Set processing flag
        wheelAnimating: true, // Set animation flag - blocks special effects
        // Only increment round if we already had a category (not first spin)
        currentRound: state.currentCategory ? state.currentRound + 1 : state.currentRound,
        // Clear previous state for new round
        currentCategory: null,
        currentSpecialEffect: null,
        timerActive: false,
        timeLeft: 0
      })),
      stopSpin: (category, specialEffect = null) => set({
        isSpinning: false,
        wheelAnimating: false, // Clear animation flag when wheel stops
        currentCategory: category,
        currentSpecialEffect: specialEffect,
      }),

      startTimer: () => {
        const { gameConfig } = get()
        set({
          timerActive: true,
          timeLeft: gameConfig?.gameSettings?.timerDuration || 20
        })
      },
      
      stopTimer: () => set({ timerActive: false, timeLeft: 0 }),
      
      updateTimer: (timeLeft) => set({ timeLeft }),
      
      dismissSpecialEffect: () => {
        console.log('🎯 Special effect dismissed - starting timer')
        const { gameConfig } = get()
        set({
          currentSpecialEffect: null,
          timerActive: true,
          timeLeft: gameConfig?.gameSettings?.timerDuration || 20
        })
      },

      nextRound: () => set(state => ({
        currentRound: state.currentRound + 1,
        currentCategory: null,
        currentSpecialEffect: null,
        timerActive: false,
        timeLeft: 0
      })),

      resetGame: () => {
        set({
          currentRound: 1,
          isSpinning: false,
          currentCategory: null,
          currentSpecialEffect: null,
          timerActive: false,
          timeLeft: 0,
          roundProcessing: false, // Reset processing flag
          wheelAnimating: false // Reset animation flag
        })
        // Reset stats for clean start
        get().resetStats()
        // Reinitialize the special effects pool
        get().initializeSpecialEffectsPool()
      },

      // Special Effects Logic
      triggerSpecialEffect: () => {
        const { specialEffectsPool, wheelAnimating, currentRound, gameConfig } = get()
        
        console.log('🔍 triggerSpecialEffect called - wheelAnimating:', wheelAnimating)
        console.log('🔍 Pool size:', specialEffectsPool?.length || 0)
        
        // CRITICAL: Block if wheel is still animating
        if (wheelAnimating) {
          console.log('⚠️ Special effect BLOCKED - wheel still animating!')
          return null
        }
        
        // If no effects left in pool, return null
        if (!specialEffectsPool || specialEffectsPool.length === 0) {
          console.log('📭 No special effects left in pool')
          return null
        }
        
        // ADAPTIVE DISTRIBUTION: Calculate remaining rounds and trigger probability
        const totalRounds = gameConfig?.gameSettings?.totalRounds || 15
        const remainingRounds = totalRounds - currentRound + 1
        const poolSize = specialEffectsPool.length
        
        console.log('📊 Current round:', currentRound, '| Total rounds:', totalRounds)
        console.log('📊 Remaining rounds:', remainingRounds, '| Pool size:', poolSize)
        
        // Calculate adaptive trigger chance for even distribution
        let triggerChance = Math.min(1.0, poolSize / remainingRounds)
        
        // Special case: If we have exactly as many effects as rounds, guarantee distribution
        if (poolSize >= remainingRounds) {
          triggerChance = 1.0
          console.log('🎯 GUARANTEED trigger - Pool ≥ Remaining rounds')
        } else {
          console.log('🎯 Adaptive trigger chance:', (triggerChance * 100).toFixed(1) + '%')
        }
        
        const randomValue = Math.random()
        const shouldTrigger = randomValue < triggerChance
        console.log('🎲 Random value:', randomValue.toFixed(3), '| Should trigger:', shouldTrigger)
        
        if (!shouldTrigger) {
          console.log('🚫 No special effect triggered (adaptive chance missed)')
          return null
        }
        
        // Take the first effect from the shuffled pool
        const effect = specialEffectsPool[0]
        const remainingPool = specialEffectsPool.slice(1)
        
        console.log('✨ Special effect triggered:', effect.name)
        console.log('📊 Remaining pool size:', remainingPool.length)
        
        set({ specialEffectsPool: remainingPool })
        
        return effect
      },

      // Wheel Spin Logic
      spinWheel: () => {
        const { gameConfig, triggerSpecialEffect } = get()
        if (!gameConfig?.categories) return

        set({ isSpinning: true })

        // Simulate spin duration (3-5 seconds)
        const spinDuration = 3000 + Math.random() * 2000
        
        setTimeout(() => {
          // Select random category
          const categories = gameConfig.categories
          const randomIndex = Math.floor(Math.random() * categories.length)
          const selectedCategory = categories[randomIndex]

          // Check for special effect
          const specialEffect = triggerSpecialEffect()

          set({
            isSpinning: false,
            currentCategory: selectedCategory,
            currentSpecialEffect: specialEffect
          })

          // Auto-start timer if not joker field
          if (!selectedCategory.isJoker) {
            get().startTimer()
          }
        }, spinDuration)
      },

      // Game Statistics
      gameStats: {
        categoriesHit: {},
        specialEffectsTriggered: {},
        roundsCompleted: 0
      },
      
      // Special Effects Pool - tracks remaining effects
      specialEffectsPool: [],
      
      initializeSpecialEffectsPool: () => {
        const { gameConfig } = get()
        if (!gameConfig?.specialEffects) {
          console.log('⚠️ No special effects config found')
          return
        }
        
        const pool = []
        Object.entries(gameConfig.specialEffects).forEach(([key, effect]) => {
          console.log(`🔧 Processing effect: ${key}, enabled: ${effect.enabled}, count: ${effect.count}`)
          if (effect.enabled) {
            for (let i = 0; i < effect.count; i++) {
              pool.push({
                type: key,
                name: effect.name,
                count: effect.count
              })
            }
          }
        })
        
        // Shuffle the pool
        for (let i = pool.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1))
          ;[pool[i], pool[j]] = [pool[j], pool[i]]
        }
        
        console.log('🎲 Special effects pool initialized with', pool.length, 'effects')
        console.log('📝 Pool contents:', pool.map(e => e.name))
        
        set({ specialEffectsPool: pool })
      },

      updateStats: (category, specialEffect) => set(state => {
        // Prevent multiple stat updates during round processing
        if (state.roundProcessing) {
          return {
            ...state,
            roundProcessing: false, // Clear processing flag
            gameStats: {
              ...state.gameStats,
              categoriesHit: {
                ...state.gameStats.categoriesHit,
                [category.id]: (state.gameStats.categoriesHit[category.id] || 0) + 1
              },
              specialEffectsTriggered: specialEffect ? {
                ...state.gameStats.specialEffectsTriggered,
                [specialEffect.type]: (state.gameStats.specialEffectsTriggered[specialEffect.type] || 0) + 1
              } : state.gameStats.specialEffectsTriggered,
              roundsCompleted: state.gameStats.roundsCompleted + 1
            }
          }
        }
        // If not processing, return state unchanged to prevent duplicate updates
        return state
      }),

      resetStats: () => set({
        gameStats: {
          categoriesHit: {},
          specialEffectsTriggered: {},
          roundsCompleted: 0
        }
      })
    }),
    {
      name: 'mindspinner-game-storage',
      partialize: (state) => ({
        gameConfig: state.gameConfig
        // gameStats are NOT persisted - they reset with each session
      }),
    }
  )
)