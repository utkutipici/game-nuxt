<template>
  <div class="bg-white rounded-xl shadow-sm p-4 sm:p-6 space-y-3 sm:space-y-4">
    <h3 class="text-lg sm:text-xl font-bold text-gray-800 text-center">
      📊 Ülke Bilgileri
    </h3>
    
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
      <!-- Capital -->
      <div class="bg-blue-50 rounded-lg p-3 sm:p-4">
        <div class="text-xs sm:text-sm text-gray-600 mb-1">Başkent</div>
        <div class="text-base sm:text-lg font-bold text-blue-600">
          🏛️ {{ country.capital }}
        </div>
      </div>

      <!-- Population -->
      <div class="bg-purple-50 rounded-lg p-3 sm:p-4">
        <div class="text-xs sm:text-sm text-gray-600 mb-1">Nüfus</div>
        <div class="text-base sm:text-lg font-bold text-purple-600">
          👥 {{ formatPopulation(country.population) }}
        </div>
      </div>

      <!-- Region -->
      <div class="bg-orange-50 rounded-lg p-3 sm:p-4">
        <div class="text-xs sm:text-sm text-gray-600 mb-1">Bölge</div>
        <div class="text-base sm:text-lg font-bold text-orange-600">
          🌏 {{ country.region }}
        </div>
      </div>

      <!-- Subregion -->
      <div class="bg-green-50 rounded-lg p-3 sm:p-4">
        <div class="text-xs sm:text-sm text-gray-600 mb-1">Alt Bölge</div>
        <div class="text-base sm:text-lg font-bold text-green-600">
          📍 {{ country.subregion }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Country } from '~/types/game'

defineProps<{
  country: Country
  formatPopulation: (population: number) => string
}>()
</script>
