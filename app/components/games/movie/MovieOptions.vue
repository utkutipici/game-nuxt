<template>
  <div class="grid grid-cols-1 gap-2 sm:gap-3">
    <button
      v-for="(option, index) in options"
      :key="index"
      :class="getOptionClass(option)"
      :disabled="isAnswered"
      @click="handleSelect(option)"
      class="px-4 sm:px-6 py-3 sm:py-4 text-left text-sm sm:text-base font-semibold rounded-xl transition-all duration-200 border-3 relative overflow-hidden group"
    >
      <!-- Movie Icon -->
      <span class="inline-flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white/50 text-sm sm:text-base font-bold mr-2 sm:mr-3">
        🎬
      </span>
      
      <!-- Movie Title -->
      <span class="inline wrap-break-word">{{ option }}</span>

      <!-- Correct/Wrong Icons -->
      <span v-if="isAnswered && showIcon(option)" class="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 text-xl sm:text-2xl">
        {{ option === correctAnswer ? '✓' : '✗' }}
      </span>

      <!-- Hover Effect -->
      <div v-if="!isAnswered" class="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-all duration-200"></div>
    </button>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  options: string[]
  correctAnswer?: string
  selectedAnswer?: string | null
  isAnswered?: boolean
}>()

const emit = defineEmits<{
  select: [answer: string]
}>()

const handleSelect = (option: string) => {
  if (!props.isAnswered) {
    emit('select', option)
  }
}

const showIcon = (option: string) => {
  return option === props.correctAnswer || option === props.selectedAnswer
}

const getOptionClass = (option: string) => {
  const base = 'transform active:scale-98'
  
  if (!props.isAnswered) {
    return `${base} bg-white border-pink-600 text-pink-600 hover:bg-pink-50 hover:-translate-y-1 hover:shadow-lg cursor-pointer`
  }

  const isSelected = option === props.selectedAnswer
  const isCorrectAnswer = option === props.correctAnswer
  
  // Doğru cevap
  if (isCorrectAnswer) {
    return `${base} bg-green-500 border-green-600 text-white shadow-lg`
  }
  
  // Seçilen yanlış cevap
  if (isSelected && !isCorrectAnswer) {
    return `${base} bg-red-500 border-red-600 text-white shadow-lg`
  }
  
  // Diğer cevaplar
  return `${base} bg-gray-100 border-gray-300 text-gray-400 cursor-not-allowed opacity-60`
}
</script>
