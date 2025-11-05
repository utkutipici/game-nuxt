<template>
  <div class="relative w-full max-w-md mx-auto">
    <!-- Game Grid Background -->
    <div 
      class="grid gap-2 sm:gap-3 p-3 sm:p-4 bg-gray-300 rounded-xl shadow-xl"
      :style="{ gridTemplateColumns: `repeat(${gridSize}, 1fr)` }"
    >
      <!-- Empty Cells -->
      <div
        v-for="i in gridSize * gridSize"
        :key="`empty-${i}`"
        class="aspect-square bg-gray-200 rounded-lg"
      />
    </div>

    <!-- Tiles Overlay -->
    <div 
      class="absolute inset-0 p-3 sm:p-4 grid gap-2 sm:gap-3"
      :style="{ gridTemplateColumns: `repeat(${gridSize}, 1fr)`, gridTemplateRows: `repeat(${gridSize}, 1fr)` }"
    >
      <TransitionGroup name="tile">
        <div
          v-for="tile in tiles"
          :key="tile.id"
          :class="[
            'rounded-lg font-bold flex items-center justify-center transition-all duration-150',
            getTileColor(tile.value),
            {
              'animate-pop': tile.isNew,
              'animate-pulse': tile.isMerged
            }
          ]"
          :style="getTileStyle(tile)"
        >
          <span :class="[
            'text-xl sm:text-2xl lg:text-3xl font-black',
            tile.value > 4 ? 'text-white' : 'text-gray-700'
          ]">
            {{ tile.value }}
          </span>
        </div>
      </TransitionGroup>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Tile } from '~/types/game'

interface Props {
  tiles: Tile[]
  gridSize: number
}

const props = defineProps<Props>()

// Tile pozisyonunu hesapla
const getTileStyle = (tile: Tile) => {
  // Her hücrenin boyutu (grid içindeki %)
  const cellPercent = 100 / props.gridSize
  
  return {
    gridColumnStart: tile.col + 1,
    gridRowStart: tile.row + 1,
    width: '100%',
    height: '100%'
  }
}

// Tile rengini belirle
const getTileColor = (value: number): string => {
  const colors: Record<number, string> = {
    2: 'bg-yellow-100 text-gray-800',
    4: 'bg-yellow-200 text-gray-800',
    8: 'bg-orange-300 text-white',
    16: 'bg-orange-400 text-white',
    32: 'bg-orange-500 text-white',
    64: 'bg-red-400 text-white',
    128: 'bg-red-500 text-white',
    256: 'bg-red-600 text-white',
    512: 'bg-red-700 text-white',
    1024: 'bg-yellow-500 text-white',
    2048: 'bg-yellow-600 text-white',
  }

  return colors[value] || 'bg-gray-800 text-white'
}
</script>

<style scoped>
@keyframes pop {
  0% {
    transform: scale(0);
    opacity: 0;
  }
  50% {
    transform: scale(1.1);
  }
  100% {
    transform: scale(1);
    opacity: 1;
  }
}

.animate-pop {
  animation: pop 0.3s ease-out;
}

.tile-enter-active {
  transition: all 0.3s ease-out;
}

.tile-enter-from {
  opacity: 0;
  transform: scale(0);
}

.tile-leave-active {
  transition: all 0.2s ease-in;
}

.tile-leave-to {
  opacity: 0;
  transform: scale(0);
}
</style>
