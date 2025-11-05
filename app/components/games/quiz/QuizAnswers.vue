<template>
  <div class="grid grid-cols-1 gap-4">
    <button
      v-for="(answer, index) in answers"
      :key="index"
      :class="getAnswerClass(answer.text)"
      :disabled="isAnswered"
      @click="handleSelect(answer.text)"
      class="px-6 py-4 text-left font-semibold rounded-xl transition-all duration-200 border-3 relative overflow-hidden group"
    >
      <!-- Answer Letter -->
      <span class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/50 font-bold mr-3">
        {{ String.fromCharCode(65 + index) }}
      </span>
      
      <!-- Answer Text -->
      <span class="inline">{{ answer.text }}</span>

      <!-- Correct/Wrong Icons -->
      <span v-if="isAnswered && showResult(answer)" class="absolute right-4 top-1/2 -translate-y-1/2 text-2xl">
        {{ answer.isCorrect ? '✓' : '✗' }}
      </span>

      <!-- Hover Effect -->
      <div v-if="!isAnswered" class="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-all duration-200"></div>
    </button>
  </div>
</template>

<script setup lang="ts">
import type { QuizAnswer } from '~/types/game'

const props = defineProps<{
  answers: readonly QuizAnswer[]
  selectedAnswer?: string | null
  isAnswered?: boolean
}>()

const emit = defineEmits<{
  select: [answer: string]
}>()

const handleSelect = (answer: string) => {
  if (!props.isAnswered) {
    emit('select', answer)
  }
}

const showResult = (answer: QuizAnswer) => {
  return answer.isCorrect || answer.text === props.selectedAnswer
}

const getAnswerClass = (answerText: string) => {
  const base = 'transform active:scale-98'
  
  if (!props.isAnswered) {
    return `${base} bg-white border-blue-600 text-blue-600 hover:bg-blue-50 hover:-translate-y-1 hover:shadow-lg cursor-pointer`
  }

  const answer = props.answers.find(a => a.text === answerText)
  const isSelected = answerText === props.selectedAnswer
  
  // Doğru cevap
  if (answer?.isCorrect) {
    return `${base} bg-green-500 border-green-600 text-white shadow-lg`
  }
  
  // Seçilen yanlış cevap
  if (isSelected && !answer?.isCorrect) {
    return `${base} bg-red-500 border-red-600 text-white shadow-lg`
  }
  
  // Diğer cevaplar
  return `${base} bg-gray-100 border-gray-300 text-gray-400 cursor-not-allowed opacity-60`
}
</script>
