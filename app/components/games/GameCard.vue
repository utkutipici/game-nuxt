<template>
  <NuxtLink :to="game.route">
    <Card hover padding="lg">
      <div class="space-y-3 sm:space-y-4">
        <!-- Icon & Title -->
        <div class="flex items-start gap-3 sm:gap-4">
          <div 
            class="text-3xl sm:text-4xl lg:text-5xl p-3 sm:p-4 rounded-2xl shrink-0"
            :style="{ background: game.color }"
          >
            {{ game.icon }}
          </div>
          <div class="flex-1 min-w-0">
            <h3 class="text-xl sm:text-2xl font-bold text-gray-800 mb-1 truncate">
              {{ game.title }}
            </h3>
            <span 
              class="inline-block px-2 sm:px-3 py-1 text-xs font-semibold rounded-full"
              :class="difficultyClass"
            >
              {{ difficultyText }}
            </span>
          </div>
        </div>

        <!-- Description -->
        <p class="text-sm sm:text-base text-gray-600 line-clamp-2">
          {{ game.description }}
        </p>

        <!-- Category -->
        <div class="flex items-center justify-between pt-3 sm:pt-4 border-t border-gray-100">
          <span class="text-xs sm:text-sm text-gray-500">
            📂 {{ game.category }}
          </span>
          <span class="text-sm sm:text-base text-purple-600 font-semibold flex items-center gap-1">
            Oyna
            <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </div>
    </Card>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { GameInfo } from '~/types/game'

const props = defineProps<{
  game: GameInfo
}>()

const difficultyText = computed(() => {
  const map = {
    easy: 'Kolay',
    medium: 'Orta',
    hard: 'Zor'
  }
  return map[props.game.difficulty]
})

const difficultyClass = computed(() => {
  const map = {
    easy: 'bg-green-100 text-green-700',
    medium: 'bg-yellow-100 text-yellow-700',
    hard: 'bg-red-100 text-red-700'
  }
  return map[props.game.difficulty]
})
</script>
