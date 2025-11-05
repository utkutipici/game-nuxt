import type { Tile, Game2048Stats } from '~/types/game'

/**
 * 2048 Oyunu Logic
 * Klasik 4x4 grid üzerinde sayıları birleştirme oyunu
 */
export const use2048Game = () => {
  const tiles = ref<Tile[]>([])
  const stats = ref<Game2048Stats>({
    score: 0,
    bestScore: 0,
    moves: 0
  })
  
  const isPlaying = ref(false)
  const isGameOver = ref(false)
  const isWon = ref(false)
  const gridSize = 4
  let tileIdCounter = 0

  // LocalStorage'dan en yüksek skoru yükle
  const loadBestScore = () => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('2048-best-score')
      if (saved) {
        stats.value.bestScore = parseInt(saved)
      }
    }
  }

  // En yüksek skoru kaydet
  const saveBestScore = () => {
    if (typeof window !== 'undefined' && stats.value.score > stats.value.bestScore) {
      stats.value.bestScore = stats.value.score
      localStorage.setItem('2048-best-score', stats.value.bestScore.toString())
    }
  }

  // Boş hücreleri bul
  const getEmptyCells = () => {
    const empty: { row: number; col: number }[] = []
    for (let row = 0; row < gridSize; row++) {
      for (let col = 0; col < gridSize; col++) {
        if (!tiles.value.find(t => t.row === row && t.col === col)) {
          empty.push({ row, col })
        }
      }
    }
    return empty
  }

  // Rastgele yeni tile ekle
  const addRandomTile = () => {
    const emptyCells = getEmptyCells()
    if (emptyCells.length === 0) return

    const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)]
    if (!randomCell) return
    
    const value = Math.random() < 0.9 ? 2 : 4 // %90 -> 2, %10 -> 4

    const newTile: Tile = {
      id: tileIdCounter++,
      value,
      row: randomCell.row,
      col: randomCell.col,
      isNew: true,
      isMerged: false
    }

    tiles.value.push(newTile)

    // isNew flag'ini animasyon için kısa süre sonra kaldır
    setTimeout(() => {
      newTile.isNew = false
    }, 200)
  }

  // Tile'ları temizle (merged flag'leri)
  const clearMergedFlags = () => {
    tiles.value.forEach(tile => {
      tile.isMerged = false
    })
  }

  // Oyunu başlat
  const startGame = () => {
    tiles.value = []
    stats.value.score = 0
    stats.value.moves = 0
    isPlaying.value = true
    isGameOver.value = false
    isWon.value = false
    tileIdCounter = 0

    loadBestScore()

    // İlk 2 tile ekle
    addRandomTile()
    addRandomTile()
  }

  // Hareket fonksiyonu
  const move = (direction: 'up' | 'down' | 'left' | 'right') => {
    if (isGameOver.value || !isPlaying.value) return

    clearMergedFlags()
    
    const oldTiles = JSON.stringify(tiles.value.map(t => ({ row: t.row, col: t.col, value: t.value })))
    
    let moved = false

    if (direction === 'left') {
      moved = moveLeft()
    } else if (direction === 'right') {
      moved = moveRight()
    } else if (direction === 'up') {
      moved = moveUp()
    } else if (direction === 'down') {
      moved = moveDown()
    }

    const newTiles = JSON.stringify(tiles.value.map(t => ({ row: t.row, col: t.col, value: t.value })))
    
    // Hareket gerçekleştiyse yeni tile ekle
    if (moved && oldTiles !== newTiles) {
      stats.value.moves++
      setTimeout(() => {
        addRandomTile()
        checkGameStatus()
        saveBestScore()
      }, 150)
    }
  }

  // Sola hareket
  const moveLeft = (): boolean => {
    let moved = false

    for (let row = 0; row < gridSize; row++) {
      const rowTiles = tiles.value
        .filter(t => t.row === row)
        .sort((a, b) => a.col - b.col)

      let targetCol = 0

      for (let i = 0; i < rowTiles.length; i++) {
        const tile = rowTiles[i]
        if (!tile) continue
        
        if (i > 0 && rowTiles[i - 1] && rowTiles[i - 1]!.value === tile.value && !rowTiles[i - 1]!.isMerged && !tile.isMerged) {
          // Birleştir
          const prevTile = rowTiles[i - 1]!
          prevTile.value *= 2
          prevTile.isMerged = true
          stats.value.score += prevTile.value
          
          // Kazanma kontrolü
          if (prevTile.value === 2048 && !isWon.value) {
            isWon.value = true
          }

          // Mevcut tile'ı kaldır
          const index = tiles.value.findIndex(t => t.id === tile.id)
          if (index !== -1) {
            tiles.value.splice(index, 1)
          }
          
          moved = true
        } else {
          // Kaydır
          if (tile.col !== targetCol) {
            tile.col = targetCol
            moved = true
          }
          targetCol++
        }
      }
    }

    return moved
  }

  // Sağa hareket
  const moveRight = (): boolean => {
    let moved = false

    for (let row = 0; row < gridSize; row++) {
      const rowTiles = tiles.value
        .filter(t => t.row === row)
        .sort((a, b) => b.col - a.col)

      let targetCol = gridSize - 1

      for (let i = 0; i < rowTiles.length; i++) {
        const tile = rowTiles[i]
        if (!tile) continue
        
        if (i > 0 && rowTiles[i - 1] && rowTiles[i - 1]!.value === tile.value && !rowTiles[i - 1]!.isMerged && !tile.isMerged) {
          const prevTile = rowTiles[i - 1]!
          prevTile.value *= 2
          prevTile.isMerged = true
          stats.value.score += prevTile.value
          
          if (prevTile.value === 2048 && !isWon.value) {
            isWon.value = true
          }

          const index = tiles.value.findIndex(t => t.id === tile.id)
          if (index !== -1) {
            tiles.value.splice(index, 1)
          }
          
          moved = true
        } else {
          if (tile.col !== targetCol) {
            tile.col = targetCol
            moved = true
          }
          targetCol--
        }
      }
    }

    return moved
  }

  // Yukarı hareket
  const moveUp = (): boolean => {
    let moved = false

    for (let col = 0; col < gridSize; col++) {
      const colTiles = tiles.value
        .filter(t => t.col === col)
        .sort((a, b) => a.row - b.row)

      let targetRow = 0

      for (let i = 0; i < colTiles.length; i++) {
        const tile = colTiles[i]
        if (!tile) continue
        
        if (i > 0 && colTiles[i - 1] && colTiles[i - 1]!.value === tile.value && !colTiles[i - 1]!.isMerged && !tile.isMerged) {
          const prevTile = colTiles[i - 1]!
          prevTile.value *= 2
          prevTile.isMerged = true
          stats.value.score += prevTile.value
          
          if (prevTile.value === 2048 && !isWon.value) {
            isWon.value = true
          }

          const index = tiles.value.findIndex(t => t.id === tile.id)
          if (index !== -1) {
            tiles.value.splice(index, 1)
          }
          
          moved = true
        } else {
          if (tile.row !== targetRow) {
            tile.row = targetRow
            moved = true
          }
          targetRow++
        }
      }
    }

    return moved
  }

  // Aşağı hareket
  const moveDown = (): boolean => {
    let moved = false

    for (let col = 0; col < gridSize; col++) {
      const colTiles = tiles.value
        .filter(t => t.col === col)
        .sort((a, b) => b.row - a.row)

      let targetRow = gridSize - 1

      for (let i = 0; i < colTiles.length; i++) {
        const tile = colTiles[i]
        if (!tile) continue
        
        if (i > 0 && colTiles[i - 1] && colTiles[i - 1]!.value === tile.value && !colTiles[i - 1]!.isMerged && !tile.isMerged) {
          const prevTile = colTiles[i - 1]!
          prevTile.value *= 2
          prevTile.isMerged = true
          stats.value.score += prevTile.value
          
          if (prevTile.value === 2048 && !isWon.value) {
            isWon.value = true
          }

          const index = tiles.value.findIndex(t => t.id === tile.id)
          if (index !== -1) {
            tiles.value.splice(index, 1)
          }
          
          moved = true
        } else {
          if (tile.row !== targetRow) {
            tile.row = targetRow
            moved = true
          }
          targetRow--
        }
      }
    }

    return moved
  }

  // Hareket mümkün mü kontrol et
  const canMove = (): boolean => {
    // Boş hücre varsa hareket mümkün
    if (getEmptyCells().length > 0) return true

    // Birleşebilecek komşu tile var mı?
    for (let row = 0; row < gridSize; row++) {
      for (let col = 0; col < gridSize; col++) {
        const tile = tiles.value.find(t => t.row === row && t.col === col)
        if (!tile) continue

        // Sağ komşu
        if (col < gridSize - 1) {
          const rightTile = tiles.value.find(t => t.row === row && t.col === col + 1)
          if (rightTile && rightTile.value === tile.value) return true
        }

        // Alt komşu
        if (row < gridSize - 1) {
          const bottomTile = tiles.value.find(t => t.row === row + 1 && t.col === col)
          if (bottomTile && bottomTile.value === tile.value) return true
        }
      }
    }

    return false
  }

  // Oyun durumunu kontrol et
  const checkGameStatus = () => {
    if (!canMove()) {
      isGameOver.value = true
      isPlaying.value = false
    }
  }

  // Keyboard kontrolü
  const handleKeyDown = (event: KeyboardEvent) => {
    if (!isPlaying.value || isGameOver.value) return

    const key = event.key
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(key)) {
      event.preventDefault()
      
      if (key === 'ArrowUp') move('up')
      else if (key === 'ArrowDown') move('down')
      else if (key === 'ArrowLeft') move('left')
      else if (key === 'ArrowRight') move('right')
    }
  }

  // Touch events için
  let touchStartX = 0
  let touchStartY = 0

  const handleTouchStart = (event: TouchEvent) => {
    const touch = event.touches[0]
    if (!touch) return
    touchStartX = touch.clientX
    touchStartY = touch.clientY
  }

  const handleTouchEnd = (event: TouchEvent) => {
    if (!isPlaying.value || isGameOver.value) return

    const touch = event.changedTouches[0]
    if (!touch) return
    
    const touchEndX = touch.clientX
    const touchEndY = touch.clientY

    const deltaX = touchEndX - touchStartX
    const deltaY = touchEndY - touchStartY

    const minSwipeDistance = 50

    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > minSwipeDistance) {
      // Yatay kaydırma
      if (deltaX > 0) {
        move('right')
      } else {
        move('left')
      }
    } else if (Math.abs(deltaY) > minSwipeDistance) {
      // Dikey kaydırma
      if (deltaY > 0) {
        move('down')
      } else {
        move('up')
      }
    }
  }

  // Event listener'ları ekle/kaldır
  onMounted(() => {
    loadBestScore()
    if (typeof window !== 'undefined') {
      window.addEventListener('keydown', handleKeyDown)
      window.addEventListener('touchstart', handleTouchStart)
      window.addEventListener('touchend', handleTouchEnd)
    }
  })

  onUnmounted(() => {
    if (typeof window !== 'undefined') {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchend', handleTouchEnd)
    }
  })

  // Reset
  const reset = () => {
    tiles.value = []
    stats.value.score = 0
    stats.value.moves = 0
    isPlaying.value = false
    isGameOver.value = false
    isWon.value = false
  }

  return {
    tiles: readonly(tiles),
    stats: readonly(stats),
    isPlaying: readonly(isPlaying),
    isGameOver: readonly(isGameOver),
    isWon: readonly(isWon),
    gridSize,
    startGame,
    move,
    reset
  }
}
