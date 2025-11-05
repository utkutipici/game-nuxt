<template>
  <div class="relative w-full max-w-xs mx-auto">
    <!-- Loading State -->
    <div v-if="isLoading" class="flex items-center justify-center h-64">
      <div class="text-center">
        <div class="inline-block w-12 h-12 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
        <p class="mt-4 text-lg text-gray-600 animate-pulse">Yükleniyor...</p>
      </div>
    </div>

    <!-- Pokemon Image Container -->
    <div v-else class="relative bg-linear-to-br from-purple-100 to-indigo-100 rounded-2xl p-8 min-h-[300px] flex items-center justify-center">
      <!-- Pokemon Image - Siluet (siyah) veya Renkli -->
      <img
        v-if="imageUrl"
        :src="imageUrl"
        :alt="alt"
        :class="imageClasses"
        class="w-full h-auto max-w-[250px] mx-auto transition-all duration-700 drop-shadow-2xl"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  imageUrl?: string
  alt?: string
  revealed?: boolean
  isLoading?: boolean
}>()

const imageClasses = computed(() => {
  return props.revealed 
    ? 'brightness-100 saturate-100 scale-100' 
    : 'brightness-0 saturate-100 scale-95'
})
</script>
