import type { Target, WhackGameStats } from '~/types/game'

/**
 * Hedef Vurma (Whack-a-Mole) oyunu logic
 * Zamana karşı hedefe tıklama oyunu
 */
export const useWhackGame = () => {
  const targets = ref<Target[]>([])
  const stats = ref<WhackGameStats>({
    score: 0,
    hits: 0,
    misses: 0,
    accuracy: 0,
    combo: 0,
    maxCombo: 0,
    timeLeft: 60
  })
  
  const isPlaying = ref(false)
  const isPaused = ref(false)
  const gameSpeed = ref(1000) // Hedef çıkma hızı (ms)
  const difficulty = ref<'easy' | 'medium' | 'hard'>('medium')
  
  let gameInterval: ReturnType<typeof setInterval> | null = null
  let timerInterval: ReturnType<typeof setInterval> | null = null
  let targetIdCounter = 0

  // Emoji havuzu (farklı hedefler)
  const targetEmojis = [
    { emoji: '🎯', points: 10 },
    { emoji: '⭐', points: 15 },
    { emoji: '💎', points: 20 },
    { emoji: '🔥', points: 25 },
    { emoji: '⚡', points: 30 }
  ]

  // Bomba (tıklarsan puan kaybı)
  const bombEmojis = [
    { emoji: '💣', points: -20 },
    { emoji: '☠️', points: -15 }
  ]

  // Zorluk ayarları
  const difficultySettings = {
    easy: { speed: 1500, targetCount: 3, bombChance: 0.1, timeLimit: 90 },
    medium: { speed: 1000, targetCount: 4, bombChance: 0.15, timeLimit: 60 },
    hard: { speed: 700, targetCount: 5, bombChance: 0.2, timeLimit: 45 }
  }

  // Rastgele pozisyon oluştur
  const getRandomPosition = (existingTargets: Target[]) => {
    const gridSize = 5
    const cellSize = 100 / gridSize
    
    let x = 0
    let y = 0
    let attempts = 0
    let isOverlapping = true

    // Çakışmayan pozisyon bul
    while (isOverlapping && attempts < 20) {
      const col = Math.floor(Math.random() * gridSize)
      const row = Math.floor(Math.random() * gridSize)
      
      x = col * cellSize + Math.random() * (cellSize - 15)
      y = row * cellSize + Math.random() * (cellSize - 15)

      isOverlapping = existingTargets.some(t => {
        const distance = Math.sqrt(Math.pow(t.x - x, 2) + Math.pow(t.y - y, 2))
        return distance < 15 && t.isActive
      })

      attempts++
    }

    return { x, y }
  }

  // Yeni hedef oluştur
  const spawnTarget = () => {
    if (!isPlaying.value || isPaused.value) return

    const settings = difficultySettings[difficulty.value]
    const activeTargets = targets.value.filter((t: Target) => t.isActive)

    // Maksimum hedef sayısına ulaştıysa yeni hedef oluşturma
    if (activeTargets.length >= settings.targetCount) return

    // Bomba mı yoksa normal hedef mi?
    const isBomb = Math.random() < settings.bombChance
    const targetData = isBomb 
      ? bombEmojis[Math.floor(Math.random() * bombEmojis.length)]
      : targetEmojis[Math.floor(Math.random() * targetEmojis.length)]

    if (!targetData) return

    const position = getRandomPosition(activeTargets)

    const newTarget: Target = {
      id: targetIdCounter++,
      x: position.x,
      y: position.y,
      isActive: true,
      isHit: false,
      emoji: targetData.emoji,
      points: targetData.points
    }

    targets.value.push(newTarget)

    // 1.5-2.5 saniye sonra hedefi kaldır
    const lifetime = 1500 + Math.random() * 1000
    setTimeout(() => {
      const target = targets.value.find((t: Target) => t.id === newTarget.id)
      if (target && target.isActive && !target.isHit) {
        target.isActive = false
        // Miss (kaçırılan hedef) - sadece bomba değilse
        if (target.points > 0) {
          stats.value.misses++
          stats.value.combo = 0
          updateAccuracy()
        }
      }
    }, lifetime)
  }

  // Hedefe tıklama
  const hitTarget = (targetId: number) => {
    const target = targets.value.find((t: Target) => t.id === targetId)
    if (!target || !target.isActive || target.isHit) return

    target.isHit = true
    target.isActive = false

    if (target.points > 0) {
      // Normal hedef - puan kazan
      stats.value.hits++
      stats.value.combo++
      
      // Combo bonusu
      const comboMultiplier = Math.min(Math.floor(stats.value.combo / 5) + 1, 3)
      const earnedPoints = target.points * comboMultiplier
      
      stats.value.score += earnedPoints
      
      if (stats.value.combo > stats.value.maxCombo) {
        stats.value.maxCombo = stats.value.combo
      }
    } else {
      // Bomba - puan kaybı
      stats.value.score = Math.max(0, stats.value.score + target.points)
      stats.value.combo = 0
      stats.value.misses++
    }

    updateAccuracy()

    // Tıklanan hedefi kısa süre sonra temizle
    setTimeout(() => {
      const index = targets.value.findIndex((t: Target) => t.id === targetId)
      if (index !== -1) {
        targets.value.splice(index, 1)
      }
    }, 300)
  }

  // Boşluğa tıklama (miss)
  const missClick = () => {
    if (!isPlaying.value || isPaused.value) return
    stats.value.misses++
    stats.value.combo = 0
    updateAccuracy()
  }

  // Doğruluk oranını güncelle
  const updateAccuracy = () => {
    const total = stats.value.hits + stats.value.misses
    stats.value.accuracy = total > 0 ? Math.round((stats.value.hits / total) * 100) : 0
  }

  // Oyunu başlat
  const startGame = () => {
    const settings = difficultySettings[difficulty.value]
    
    // Reset
    targets.value = []
    stats.value = {
      score: 0,
      hits: 0,
      misses: 0,
      accuracy: 0,
      combo: 0,
      maxCombo: 0,
      timeLeft: settings.timeLimit
    }
    targetIdCounter = 0
    isPlaying.value = true
    isPaused.value = false
    gameSpeed.value = settings.speed

    // Hedef spawn timer
    gameInterval = setInterval(() => {
      if (!isPaused.value) {
        spawnTarget()
      }
    }, gameSpeed.value)

    // Geri sayım timer
    timerInterval = setInterval(() => {
      if (!isPaused.value && stats.value.timeLeft > 0) {
        stats.value.timeLeft--
        
        // Zorluk artışı (her 20 saniyede hız artar)
        if (stats.value.timeLeft % 20 === 0 && gameSpeed.value > 400) {
          gameSpeed.value -= 100
          if (gameInterval) {
            clearInterval(gameInterval)
          }
          gameInterval = setInterval(() => {
            if (!isPaused.value) {
              spawnTarget()
            }
          }, gameSpeed.value)
        }
      } else if (stats.value.timeLeft <= 0) {
        endGame()
      }
    }, 1000)
  }

  // Oyunu duraklat/devam ettir
  const togglePause = () => {
    isPaused.value = !isPaused.value
  }

  // Oyunu bitir
  const endGame = () => {
    isPlaying.value = false
    isPaused.value = false
    
    if (gameInterval) {
      clearInterval(gameInterval)
      gameInterval = null
    }
    
    if (timerInterval) {
      clearInterval(timerInterval)
      timerInterval = null
    }

    // Aktif hedefleri temizle
    targets.value.forEach((t: Target) => {
      t.isActive = false
    })
  }

  // Zorluk değiştir
  const setDifficulty = (level: 'easy' | 'medium' | 'hard') => {
    difficulty.value = level
  }

  // Reset
  const reset = () => {
    endGame()
    targets.value = []
    stats.value = {
      score: 0,
      hits: 0,
      misses: 0,
      accuracy: 0,
      combo: 0,
      maxCombo: 0,
      timeLeft: 60
    }
  }

  // Cleanup on unmount
  onUnmounted(() => {
    endGame()
  })

  return {
    targets: readonly(targets),
    stats: readonly(stats),
    isPlaying: readonly(isPlaying),
    isPaused: readonly(isPaused),
    difficulty,
    startGame,
    hitTarget,
    missClick,
    togglePause,
    endGame,
    setDifficulty,
    reset
  }
}
