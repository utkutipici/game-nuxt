<template>
  <div class="grid grid-cols-2 gap-4">
    <button
      v-for="option in options"
      :key="option"
      :class="getOptionClass(option)"
      :disabled="isAnswered"
      @click="handleSelect(option)"
      class="px-6 py-4 text-lg font-semibold rounded-xl transition-all duration-200 border-3"
    >
      {{ formatName(option) }}
    </button>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  options: readonly string[]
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

const formatName = (name: string) => {
  return name.charAt(0).toUpperCase() + name.slice(1)
}

const getOptionClass = (option: string) => {
  const base = 'transform active:scale-95'
  
  if (!props.isAnswered) {
    return `${base} bg-white border-purple-600 text-purple-600 hover:bg-purple-50 hover:-translate-y-1 hover:shadow-lg`
  }
  
  // Cevap verildiyse
  const isSelected = option === props.selectedAnswer
  const isCorrectAnswer = option === props.correctAnswer
  
  if (isCorrectAnswer) {
    return `${base} bg-green-500 border-green-600 text-white shadow-lg`
  }
  
  if (isSelected && !isCorrectAnswer) {
    return `${base} bg-red-500 border-red-600 text-white shadow-lg`
  }
  
  return `${base} bg-gray-100 border-gray-300 text-gray-400 cursor-not-allowed`
}
</script>
