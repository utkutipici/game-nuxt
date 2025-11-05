import type { Cell, Food, AgarStats } from '~/types/game'

/**
 * Agar.io tarzı oyun logic
 * Mouse ile hareket, yem toplama, bot'ları yeme
 */
export const useAgarGame = () => {
  // Oyun durumu
  const player = ref<Cell | null>(null)
  const cells = ref<Cell[]>([])
  const foods = ref<Food[]>([])
  const stats = ref<AgarStats>({
    mass: 10,
    cells: 0,
    timeAlive: 0,
    maxMass: 10,
    kills: 0
  })
  
  const isPlaying = ref(false)
  const isGameOver = ref(false)
  const mouseX = ref(0)
  const mouseY = ref(0)
  
  // Dünya ayarları
  const WORLD_WIDTH = 3000
  const WORLD_HEIGHT = 3000
  const MAX_FOOD = 200
  const MAX_BOTS = 15
  const INITIAL_RADIUS = 20
  const FOOD_RADIUS = 5
  
  let cellIdCounter = 0
  let foodIdCounter = 0
  let gameTime = 0

  // Rastgele renk üret
  const randomColor = (): string => {
    const colors = [
      '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', 
      '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2',
      '#F8B739', '#52B788', '#FF6F91', '#A8DADC'
    ]
    return colors[Math.floor(Math.random() * colors.length)] || '#3B82F6'
  }

  // Rastgele pozisyon
  const randomPosition = () => ({
    x: Math.random() * WORLD_WIDTH,
    y: Math.random() * WORLD_HEIGHT
  })

  // İsim üret
  const randomName = (): string => {
    const names = [
      'Bot_Alpha', 'Bot_Beta', 'Bot_Gamma', 'Bot_Delta', 
      'Bot_Omega', 'Bot_Sigma', 'Bot_Theta', 'Bot_Zeta',
      'AI_Hunter', 'AI_Warrior', 'AI_Ghost', 'AI_Shadow',
      'CellMaster', 'BlobKing', 'Absorber', 'Predator'
    ]
    return names[Math.floor(Math.random() * names.length)] || 'Bot'
  }

  // Yem oluştur
  const createFood = (): Food => {
    const pos = randomPosition()
    return {
      id: foodIdCounter++,
      x: pos.x,
      y: pos.y,
      color: randomColor(),
      radius: FOOD_RADIUS
    }
  }

  // Bot oluştur
  const createBot = (): Cell => {
    const pos = randomPosition()
    return {
      id: cellIdCounter++,
      x: pos.x,
      y: pos.y,
      radius: INITIAL_RADIUS + Math.random() * 15,
      color: randomColor(),
      name: randomName(),
      isPlayer: false,
      vx: (Math.random() - 0.5) * 1,
      vy: (Math.random() - 0.5) * 1
    }
  }

  // Oyunu başlat
  const startGame = () => {
    // Player oluştur
    player.value = {
      id: cellIdCounter++,
      x: WORLD_WIDTH / 2,
      y: WORLD_HEIGHT / 2,
      radius: INITIAL_RADIUS,
      color: '#3B82F6',
      name: 'YOU',
      isPlayer: true
    }

    // Bot'ları oluştur
    cells.value = []
    for (let i = 0; i < MAX_BOTS; i++) {
      cells.value.push(createBot())
    }

    // Yem oluştur
    foods.value = []
    for (let i = 0; i < MAX_FOOD; i++) {
      foods.value.push(createFood())
    }

    // Stats reset
    stats.value = {
      mass: 10,
      cells: 0,
      timeAlive: 0,
      maxMass: 10,
      kills: 0
    }

    isPlaying.value = true
    isGameOver.value = false
    gameTime = 0
  }

  // İki circle arasında çarpışma kontrolü
  const checkCollision = (c1: { x: number; y: number; radius: number }, c2: { x: number; y: number; radius: number }): boolean => {
    const dx = c1.x - c2.x
    const dy = c1.y - c2.y
    const distance = Math.sqrt(dx * dx + dy * dy)
    return distance < c1.radius + c2.radius
  }

  // Bir cell diğerini yiyebilir mi?
  const canEat = (eater: Cell, prey: Cell | Food): boolean => {
    const eaterArea = Math.PI * eater.radius * eater.radius
    const preyRadius = 'radius' in prey ? prey.radius : FOOD_RADIUS
    const preyArea = Math.PI * preyRadius * preyRadius
    return eaterArea > preyArea * 1.2 // %20 daha büyük olmalı
  }

  // Player güncelle
  const updatePlayer = (deltaTime: number) => {
    if (!player.value) return

    // Mouse yönünde hareket et
    const dx = mouseX.value - player.value.x
    const dy = mouseY.value - player.value.y
    const distance = Math.sqrt(dx * dx + dy * dy)

    if (distance > 20) { // Daha az hassas (5 → 20)
      // Hız = büyüklüğe göre azalır (daha da yavaş)
      const speed = Math.max(0.8, 3 - player.value.radius / 20)
      const vx = (dx / distance) * speed
      const vy = (dy / distance) * speed

      player.value.x += vx
      player.value.y += vy

      // Dünya sınırları
      player.value.x = Math.max(player.value.radius, Math.min(WORLD_WIDTH - player.value.radius, player.value.x))
      player.value.y = Math.max(player.value.radius, Math.min(WORLD_HEIGHT - player.value.radius, player.value.y))
    }

    // Yem ye
    foods.value = foods.value.filter(food => {
      if (checkCollision(player.value!, food)) {
        // Büyü
        const area = Math.PI * player.value!.radius * player.value!.radius
        const foodArea = Math.PI * FOOD_RADIUS * FOOD_RADIUS
        const newArea = area + foodArea
        player.value!.radius = Math.sqrt(newArea / Math.PI)
        
        stats.value.mass = Math.floor(player.value!.radius)
        if (stats.value.mass > stats.value.maxMass) {
          stats.value.maxMass = stats.value.mass
        }
        
        return false // Yemi kaldır
      }
      return true
    })

    // Bot'ları ye veya yenilme kontrolü
    cells.value = cells.value.filter(cell => {
      if (checkCollision(player.value!, cell)) {
        if (canEat(player.value!, cell)) {
          // Bot'u ye
          const area = Math.PI * player.value!.radius * player.value!.radius
          const cellArea = Math.PI * cell.radius * cell.radius
          const newArea = area + cellArea
          player.value!.radius = Math.sqrt(newArea / Math.PI)
          
          stats.value.mass = Math.floor(player.value!.radius)
          stats.value.kills++
          if (stats.value.mass > stats.value.maxMass) {
            stats.value.maxMass = stats.value.mass
          }
          
          return false // Bot'u kaldır
        } else if (canEat(cell, player.value!)) {
          // Bot seni yedi - Game Over!
          isGameOver.value = true
          isPlaying.value = false
          return true
        }
      }
      return true
    })
  }

  // Bot'ları güncelle (basit AI)
  const updateBots = (deltaTime: number) => {
    cells.value.forEach(bot => {
      if (!bot.vx || !bot.vy) return

      // Rastgele yön değiştir (bazen)
      if (Math.random() < 0.02) {
        bot.vx = (Math.random() - 0.5) * 1
        bot.vy = (Math.random() - 0.5) * 1
      }

      // En yakın yeme git (basit AI)
      if (foods.value.length > 0 && Math.random() < 0.3) {
        let nearestFood = foods.value[0]
        let minDist = Infinity

        foods.value.forEach(food => {
          const dist = Math.sqrt((bot.x - food.x) ** 2 + (bot.y - food.y) ** 2)
          if (dist < minDist) {
            minDist = dist
            nearestFood = food
          }
        })

        if (nearestFood) {
          const dx = nearestFood.x - bot.x
          const dy = nearestFood.y - bot.y
          const distance = Math.sqrt(dx * dx + dy * dy)
          if (distance > 0) {
            bot.vx = (dx / distance) * 0.7
            bot.vy = (dy / distance) * 0.7
          }
        }
      }

      // Hareket et (daha da yavaş)
      const speed = Math.max(0.4, 2 - bot.radius / 25)
      bot.x += bot.vx! * speed
      bot.y += bot.vy! * speed

      // Sınır kontrolü - duvardan sek
      if (bot.x < bot.radius || bot.x > WORLD_WIDTH - bot.radius) {
        bot.vx = -bot.vx!
      }
      if (bot.y < bot.radius || bot.y > WORLD_HEIGHT - bot.radius) {
        bot.vy = -bot.vy!
      }

      bot.x = Math.max(bot.radius, Math.min(WORLD_WIDTH - bot.radius, bot.x))
      bot.y = Math.max(bot.radius, Math.min(WORLD_HEIGHT - bot.radius, bot.y))

      // Yem ye
      foods.value = foods.value.filter(food => {
        if (checkCollision(bot, food)) {
          const area = Math.PI * bot.radius * bot.radius
          const foodArea = Math.PI * FOOD_RADIUS * FOOD_RADIUS
          const newArea = area + foodArea
          bot.radius = Math.sqrt(newArea / Math.PI)
          return false
        }
        return true
      })
    })

    // Bot vs Bot
    for (let i = 0; i < cells.value.length; i++) {
      for (let j = i + 1; j < cells.value.length; j++) {
        const bot1 = cells.value[i]
        const bot2 = cells.value[j]
        
        if (bot1 && bot2 && checkCollision(bot1, bot2)) {
          if (canEat(bot1, bot2)) {
            const area = Math.PI * bot1.radius * bot1.radius
            const bot2Area = Math.PI * bot2.radius * bot2.radius
            bot1.radius = Math.sqrt((area + bot2Area) / Math.PI)
            cells.value.splice(j, 1)
            j--
          } else if (canEat(bot2, bot1)) {
            const area = Math.PI * bot2.radius * bot2.radius
            const bot1Area = Math.PI * bot1.radius * bot1.radius
            bot2.radius = Math.sqrt((area + bot1Area) / Math.PI)
            cells.value.splice(i, 1)
            i--
            break
          }
        }
      }
    }
  }

  // Yem yenile
  const updateFood = () => {
    // Eksik yemleri doldur
    while (foods.value.length < MAX_FOOD) {
      foods.value.push(createFood())
    }

    // Eksik bot'ları doldur
    while (cells.value.length < MAX_BOTS) {
      cells.value.push(createBot())
    }
  }

  // Ana update döngüsü
  const update = (deltaTime: number) => {
    if (!isPlaying.value || isGameOver.value) return

    gameTime += deltaTime
    stats.value.timeAlive = Math.floor(gameTime / 1000)
    stats.value.cells = cells.value.length

    updatePlayer(deltaTime)
    updateBots(deltaTime)
    updateFood()
  }

  // Mouse pozisyonunu güncelle
  const updateMousePosition = (worldX: number, worldY: number) => {
    mouseX.value = worldX
    mouseY.value = worldY
  }

  // Reset
  const reset = () => {
    player.value = null
    cells.value = []
    foods.value = []
    isPlaying.value = false
    isGameOver.value = false
    gameTime = 0
  }

  // Leaderboard hesapla
  const getLeaderboard = computed(() => {
    const allCells = [...cells.value]
    if (player.value) {
      allCells.push(player.value)
    }
    
    return allCells
      .sort((a, b) => b.radius - a.radius)
      .slice(0, 10)
      .map((cell, index) => ({
        rank: index + 1,
        name: cell.name,
        mass: Math.floor(cell.radius),
        isPlayer: cell.isPlayer
      }))
  })

  return {
    player: readonly(player),
    cells: readonly(cells),
    foods: readonly(foods),
    stats: readonly(stats),
    isPlaying: readonly(isPlaying),
    isGameOver: readonly(isGameOver),
    leaderboard: getLeaderboard,
    worldWidth: WORLD_WIDTH,
    worldHeight: WORLD_HEIGHT,
    startGame,
    update,
    updateMousePosition,
    reset
  }
}
