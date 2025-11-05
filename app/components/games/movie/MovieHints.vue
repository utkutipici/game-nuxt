<template>
  <div class="space-y-3 sm:space-y-4">
    <div class="text-center mb-3 sm:mb-4">
      <p class="text-xs sm:text-sm text-gray-600 mb-2">
        İpucu kullanarak tahmin et! (Her ipucu -5 puan)
      </p>
      <div class="flex items-center justify-center gap-2">
        <span class="text-base sm:text-lg font-semibold text-purple-600">
          {{ revealedCount }}/{{ totalHints }} İpucu Kullanıldı
        </span>
      </div>
    </div>

    <!-- Hints Grid -->
    <div class="grid grid-cols-1 gap-2 sm:gap-3">
      <div
        v-for="(hint, index) in hints"
        :key="index"
        :class="hintClass(hint.revealed)"
        class="p-3 sm:p-4 rounded-xl transition-all duration-300"
      >
        <div v-if="hint.revealed" class="flex items-center gap-2 sm:gap-3">
          <span class="text-xl sm:text-2xl">{{ getHintIcon(hint.type) }}</span>
          <span class="text-sm sm:text-base font-semibold text-gray-800">{{ hint.text }}</span>
        </div>
        <div v-else class="flex items-center gap-2 sm:gap-3 text-gray-400">
          <span class="text-xl sm:text-2xl">🔒</span>
          <span class="text-sm sm:text-base font-semibold">İpucu {{ index + 1 }}</span>
        </div>
      </div>
    </div>

    <!-- Reveal Hint Button -->
    <Button
      v-if="canRevealMore"
      variant="secondary"
      size="md"
      full-width
      @click="$emit('reveal-hint')"
    >
      🔓 İpucu Göster (-5 puan)
    </Button>
  </div>
</template>

<script setup lang="ts">
import type { MovieHint } from '~/types/game'

const props = defineProps<{
  hints: MovieHint[]
  revealedCount: number
  canRevealMore?: boolean
}>()

defineEmits<{
  'reveal-hint': []
}>()

const totalHints = computed(() => props.hints.length)

const hintClass = (revealed: boolean) => {
  return revealed
    ? 'bg-linear-to-r from-green-50 to-emerald-50 border-2 border-green-300'
    : 'bg-gray-100 border-2 border-gray-300'
}

const getHintIcon = (type: string) => {
  const icons: Record<string, string> = {
    genre: '🎭',
    year: '📅',
    rating: '⭐'
  }
  return icons[type] || '💡'
}
</script>
