import { useRef, useEffect } from 'react'
import { Howl } from 'howler'
import { useGameStore } from '../stores/gameStore'

// Placeholder URLs - These would be replaced with actual sound files
const SOUND_URLS = {
  wheelSpin: 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEAIgAAACiAAAABAAgA', // Placeholder
  wheelStop: 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEAIgAAACiAAAABAAgB',
  specialEffect: 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEAIgAAACiAAAABAAgC',
  timerTick: 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEAIgAAACiAAAABAAgD',
  timerWarning: 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEAIgAAACiAAAABAAgE'
}

const useSoundManager = () => {
  const { gameConfig } = useGameStore()
  const soundsRef = useRef({})

  useEffect(() => {
    if (!gameConfig?.gameSettings?.soundEnabled) {
      return
    }

    // Initialize sounds with Victorian/mechanical themes
    soundsRef.current = {
      wheelSpin: new Howl({
        src: [SOUND_URLS.wheelSpin],
        volume: 0.6,
        loop: true,
        rate: 1.0,
        onload: () => console.log('Wheel spin sound loaded')
      }),
      
      wheelStop: new Howl({
        src: [SOUND_URLS.wheelStop],
        volume: 0.8,
        rate: 1.0,
        onload: () => console.log('Wheel stop sound loaded')
      }),
      
      specialEffect: new Howl({
        src: [SOUND_URLS.specialEffect],
        volume: 0.7,
        rate: 1.0,
        onload: () => console.log('Special effect sound loaded')
      }),
      
      timerTick: new Howl({
        src: [SOUND_URLS.timerTick],
        volume: 0.4,
        rate: 1.0,
        onload: () => console.log('Timer tick sound loaded')
      }),
      
      timerWarning: new Howl({
        src: [SOUND_URLS.timerWarning],
        volume: 0.9,
        rate: 1.2,
        onload: () => console.log('Timer warning sound loaded')
      })
    }

    return () => {
      // Cleanup sounds
      Object.values(soundsRef.current).forEach(sound => {
        if (sound) {
          sound.unload()
        }
      })
    }
  }, [gameConfig?.gameSettings?.soundEnabled])

  const playSound = (soundName, options = {}) => {
    if (!gameConfig?.gameSettings?.soundEnabled) {
      return
    }

    const sound = soundsRef.current[soundName]
    if (sound) {
      if (options.stop) {
        sound.stop()
      }
      if (options.volume !== undefined) {
        sound.volume(options.volume)
      }
      if (options.rate !== undefined) {
        sound.rate(options.rate)
      }
      sound.play()
    }
  }

  const stopSound = (soundName) => {
    const sound = soundsRef.current[soundName]
    if (sound) {
      sound.stop()
    }
  }

  const stopAllSounds = () => {
    Object.values(soundsRef.current).forEach(sound => {
      if (sound) {
        sound.stop()
      }
    })
  }

  return {
    playSound,
    stopSound,
    stopAllSounds,
    isEnabled: gameConfig?.gameSettings?.soundEnabled || false
  }
}

export default useSoundManager