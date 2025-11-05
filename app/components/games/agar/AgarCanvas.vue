<template>
  <div class="relative w-full h-full bg-gray-900 overflow-hidden" ref="containerRef">
    <!-- Canvas -->
    <canvas
      ref="canvasRef"
      :width="canvasWidth"
      :height="canvasHeight"
      class="absolute inset-0 cursor-crosshair"
      @mousemove="handleMouseMove"
      @touchmove="handleTouchMove"
      @touchstart="handleTouchStart"
    />

    <!-- Stats Overlay -->
    <div class="absolute top-4 left-4 z-10">
      <div class="bg-black/70 backdrop-blur-sm rounded-lg p-3 text-white space-y-1">
        <div class="text-sm font-semibold">⚡ Kütle: <span class="text-blue-400">{{ stats.mass }}</span></div>
        <div class="text-xs text-gray-300">🏆 En Yüksek: {{ stats.maxMass }}</div>
        <div class="text-xs text-gray-300">⏱️ Süre: {{ stats.timeAlive }}s</div>
        <div class="text-xs text-gray-300">💀 Skor: {{ stats.kills }}</div>
      </div>
    </div>

    <!-- Leaderboard -->
    <div class="absolute top-4 right-4 z-10">
      <div class="bg-black/70 backdrop-blur-sm rounded-lg p-3 text-white min-w-[180px]">
        <h3 class="text-sm font-bold mb-2 text-center border-b border-gray-600 pb-1">
          🏆 Liderler
        </h3>
        <div class="space-y-1">
          <div
            v-for="entry in leaderboard"
            :key="entry.rank"
            :class="[
              'flex items-center justify-between text-xs',
              entry.isPlayer ? 'text-blue-400 font-semibold' : 'text-gray-300'
            ]"
          >
            <span class="flex items-center gap-1">
              <span class="w-4">{{ entry.rank }}.</span>
              <span class="truncate max-w-20">{{ entry.name }}</span>
            </span>
            <span class="font-mono">{{ entry.mass }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Controls Info (mobil için) -->
    <div class="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 md:hidden">
      <div class="bg-black/70 backdrop-blur-sm rounded-full px-4 py-2 text-white text-xs">
        👆 Dokun ve hareket ettir
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Cell, Food } from '~/types/game'

interface Props {
  player: Cell | null
  cells: readonly Cell[]
  foods: readonly Food[]
  stats: {
    mass: number
    cells: number
    timeAlive: number
    maxMass: number
    kills: number
  }
  leaderboard: Array<{
    rank: number
    name: string
    mass: number
    isPlayer: boolean
  }>
  worldWidth: number
  worldHeight: number
  isPlaying: boolean
}

const props = defineProps<Props>()
const emit = defineEmits<{
  mouseMove: [worldX: number, worldY: number]
  update: [deltaTime: number]
}>()

const canvasRef = ref<HTMLCanvasElement>()
const containerRef = ref<HTMLDivElement>()
const canvasWidth = ref(800)
const canvasHeight = ref(600)

// Viewport (kamera)
const camera = ref({
  x: 0,
  y: 0,
  scale: 1
})

// Resize canvas
const updateCanvasSize = () => {
  if (!containerRef.value) return
  const rect = containerRef.value.getBoundingClientRect()
  canvasWidth.value = rect.width
  canvasHeight.value = rect.height
}

// Mouse/Touch handlers
const handleMouseMove = (e: MouseEvent) => {
  if (!canvasRef.value || !props.player) return
  
  const rect = canvasRef.value.getBoundingClientRect()
  const canvasX = e.clientX - rect.left
  const canvasY = e.clientY - rect.top
  
  // Canvas koordinatını dünya koordinatına çevir
  const worldX = (canvasX - canvasWidth.value / 2) / camera.value.scale + camera.value.x
  const worldY = (canvasY - canvasHeight.value / 2) / camera.value.scale + camera.value.y
  
  emit('mouseMove', worldX, worldY)
}

const handleTouchMove = (e: TouchEvent) => {
  e.preventDefault()
  const touch = e.touches[0]
  if (!touch || !canvasRef.value || !props.player) return
  
  const rect = canvasRef.value.getBoundingClientRect()
  const canvasX = touch.clientX - rect.left
  const canvasY = touch.clientY - rect.top
  
  const worldX = (canvasX - canvasWidth.value / 2) / camera.value.scale + camera.value.x
  const worldY = (canvasY - canvasHeight.value / 2) / camera.value.scale + camera.value.y
  
  emit('mouseMove', worldX, worldY)
}

const handleTouchStart = (e: TouchEvent) => {
  e.preventDefault()
}

// Render
const render = () => {
  const canvas = canvasRef.value
  if (!canvas) return
  
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  // Clear
  ctx.fillStyle = '#111827'
  ctx.fillRect(0, 0, canvasWidth.value, canvasHeight.value)

  // Kamera konumu - player'ı takip et
  if (props.player) {
    camera.value.x = props.player.x
    camera.value.y = props.player.y
    
    // Zoom - büyüdükçe zoom out
    const targetScale = Math.max(0.5, Math.min(1, 50 / props.player.radius))
    camera.value.scale += (targetScale - camera.value.scale) * 0.1
  }

  ctx.save()
  ctx.translate(canvasWidth.value / 2, canvasHeight.value / 2)
  ctx.scale(camera.value.scale, camera.value.scale)
  ctx.translate(-camera.value.x, -camera.value.y)

  // Grid arka plan
  ctx.strokeStyle = '#1F2937'
  ctx.lineWidth = 1 / camera.value.scale
  
  const gridSize = 50
  const startX = Math.floor(camera.value.x / gridSize) * gridSize
  const startY = Math.floor(camera.value.y / gridSize) * gridSize
  const endX = camera.value.x + (canvasWidth.value / camera.value.scale)
  const endY = camera.value.y + (canvasHeight.value / camera.value.scale)

  for (let x = startX; x < endX; x += gridSize) {
    ctx.beginPath()
    ctx.moveTo(x, startY)
    ctx.lineTo(x, endY)
    ctx.stroke()
  }

  for (let y = startY; y < endY; y += gridSize) {
    ctx.beginPath()
    ctx.moveTo(startX, y)
    ctx.lineTo(endX, y)
    ctx.stroke()
  }

  // Dünya sınırları
  ctx.strokeStyle = '#EF4444'
  ctx.lineWidth = 5 / camera.value.scale
  ctx.strokeRect(0, 0, props.worldWidth, props.worldHeight)

  // Food çiz
  props.foods.forEach(food => {
    ctx.fillStyle = food.color
    ctx.beginPath()
    ctx.arc(food.x, food.y, food.radius, 0, Math.PI * 2)
    ctx.fill()
  })

  // Cells çiz (önce büyükten küçüğe - rendering order)
  const allCells = [...props.cells]
  if (props.player) {
    allCells.push(props.player)
  }

  allCells
    .sort((a, b) => a.radius - b.radius)
    .forEach(cell => {
      // Gölge
      ctx.shadowColor = 'rgba(0, 0, 0, 0.3)'
      ctx.shadowBlur = 10 / camera.value.scale
      ctx.shadowOffsetX = 3 / camera.value.scale
      ctx.shadowOffsetY = 3 / camera.value.scale

      // Cell gövdesi
      ctx.fillStyle = cell.color
      ctx.beginPath()
      ctx.arc(cell.x, cell.y, cell.radius, 0, Math.PI * 2)
      ctx.fill()

      // Border
      ctx.strokeStyle = cell.isPlayer ? '#FFFFFF' : 'rgba(255, 255, 255, 0.3)'
      ctx.lineWidth = (cell.isPlayer ? 3 : 2) / camera.value.scale
      ctx.stroke()

      ctx.shadowColor = 'transparent'

      // İsim
      ctx.fillStyle = '#FFFFFF'
      ctx.font = `bold ${Math.max(10, cell.radius / 3)}px sans-serif`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(cell.name, cell.x, cell.y)

      // Kütle
      ctx.font = `${Math.max(8, cell.radius / 4)}px sans-serif`
      ctx.fillText(Math.floor(cell.radius).toString(), cell.x, cell.y + cell.radius / 2.5)
    })

  ctx.restore()
}

// Animation loop
let lastTime = 0
const animate = (time: number) => {
  if (!props.isPlaying) return

  const deltaTime = time - lastTime
  lastTime = time

  emit('update', deltaTime)
  render()

  requestAnimationFrame(animate)
}

// Lifecycle
onMounted(() => {
  updateCanvasSize()
  window.addEventListener('resize', updateCanvasSize)
  
  if (props.isPlaying) {
    lastTime = performance.now()
    requestAnimationFrame(animate)
  }
})

onUnmounted(() => {
  window.removeEventListener('resize', updateCanvasSize)
})

// Watch isPlaying
watch(() => props.isPlaying, (playing) => {
  if (playing) {
    lastTime = performance.now()
    requestAnimationFrame(animate)
  }
})
</script>
