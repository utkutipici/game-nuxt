<template>
  <div class="space-y-6">
    <!-- Question Header -->
    <div class="bg-linear-to-r from-blue-50 to-indigo-50 rounded-xl p-6">
      <div class="flex items-center justify-between mb-4">
        <span class="text-sm font-semibold text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
          📚 {{ category }}
        </span>
        <span 
          :class="difficultyClass"
          class="text-sm font-semibold px-3 py-1 rounded-full"
        >
          {{ difficultyText }}
        </span>
      </div>

      <!-- Question Text -->
      <h2 class="text-2xl font-bold text-gray-800 leading-relaxed">
        {{ questionText }}
      </h2>

      <!-- Question Type -->
      <div v-if="type" class="mt-4 text-sm text-gray-500">
        {{ type === 'boolean' ? '✓/✗ Doğru/Yanlış' : '🎯 Çoktan Seçmeli' }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  questionText: string
  category: string
  difficulty: 'easy' | 'medium' | 'hard'
  type?: 'multiple' | 'boolean'
}>()

const difficultyText = computed(() => {
  const map = {
    easy: 'Kolay',
    medium: 'Orta',
    hard: 'Zor'
  }
  return map[props.difficulty]
})

const difficultyClass = computed(() => {
  const map = {
    easy: 'bg-green-100 text-green-700',
    medium: 'bg-yellow-100 text-yellow-700',
    hard: 'bg-red-100 text-red-700'
  }
  return map[props.difficulty]
})
</script>
