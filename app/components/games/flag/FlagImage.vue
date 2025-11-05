<template>
  <div class="relative w-full max-w-2xl mx-auto">
    <!-- Loading State -->
    <div v-if="isLoading" class="flex items-center justify-center h-64 sm:h-96">
      <div class="text-center">
        <div class="inline-block w-12 h-12 border-4 border-green-600 border-t-transparent rounded-full animate-spin"></div>
        <p class="mt-4 text-base sm:text-lg text-gray-600 animate-pulse">Bayrak yükleniyor...</p>
      </div>
    </div>

    <!-- Flag Image -->
    <div v-else class="relative">
      <div class="aspect-video rounded-2xl overflow-hidden shadow-2xl bg-white border-4 border-gray-200">
        <img
          v-if="flagUrl"
          :src="flagUrl"
          :alt="alt"
          class="w-full h-full object-contain"
        />
        
        <!-- Fallback -->
        <div v-else class="w-full h-full flex items-center justify-center bg-gray-100">
          <span class="text-6xl sm:text-8xl">🏳️</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  flagUrl?: string
  alt?: string
  isLoading?: boolean
}>()
</script>
