<template>
  <div class="relative w-full max-w-md mx-auto">
    <!-- Loading State -->
    <div v-if="isLoading" class="flex items-center justify-center h-96">
      <div class="text-center">
        <div class="inline-block w-12 h-12 border-4 border-pink-600 border-t-transparent rounded-full animate-spin"></div>
        <p class="mt-4 text-lg text-gray-600 animate-pulse">Film yükleniyor...</p>
      </div>
    </div>

    <!-- Movie Poster -->
    <div v-else class="relative">
      <!-- Poster Container -->
      <div class="relative aspect-2/3 rounded-2xl overflow-hidden shadow-2xl bg-linear-to-br from-gray-800 to-gray-900">
        <img
          v-if="posterUrl"
          :src="posterUrl"
          :alt="alt"
          class="w-full h-full object-cover transition-all duration-700"
        />
        
        <!-- Fallback -->
        <div v-else class="w-full h-full flex items-center justify-center">
          <span class="text-6xl">🎬</span>
        </div>
      </div>

      <!-- Rating Badge -->
      <div v-if="rating" class="absolute top-4 right-4 bg-yellow-500 text-white px-4 py-2 rounded-full font-bold shadow-lg">
        ⭐ {{ rating }}/10
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  posterUrl?: string
  alt?: string
  revealed?: boolean
  isLoading?: boolean
  rating?: number
}>()
</script>
