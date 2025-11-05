<template>
  <div class="bg-blue-50 rounded-xl p-4 sm:p-6 space-y-4">
    <h3 class="text-lg sm:text-xl font-bold text-gray-800 text-center">
      📖 Nasıl Oynanır?
    </h3>
    
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <!-- Rule 1 -->
      <div class="bg-white rounded-lg p-3 sm:p-4">
        <div class="flex items-start gap-3">
          <span class="text-2xl sm:text-3xl">🎯</span>
          <div>
            <h4 class="font-bold text-gray-800 mb-1">Hedefe Tıkla</h4>
            <p class="text-xs sm:text-sm text-gray-600">
              Ekranda beliren hedeflere hızlıca tıkla ve puan kazan!
            </p>
          </div>
        </div>
      </div>

      <!-- Rule 2 -->
      <div class="bg-white rounded-lg p-3 sm:p-4">
        <div class="flex items-start gap-3">
          <span class="text-2xl sm:text-3xl">💣</span>
          <div>
            <h4 class="font-bold text-gray-800 mb-1">Bombalardan Kaçın</h4>
            <p class="text-xs sm:text-sm text-gray-600">
              Siyah bombalara tıklarsan puan kaybedersin!
            </p>
          </div>
        </div>
      </div>

      <!-- Rule 3 -->
      <div class="bg-white rounded-lg p-3 sm:p-4">
        <div class="flex items-start gap-3">
          <span class="text-2xl sm:text-3xl">🔥</span>
          <div>
            <h4 class="font-bold text-gray-800 mb-1">Combo Yap</h4>
            <p class="text-xs sm:text-sm text-gray-600">
              Arka arkaya isabet ettir, combo bonusu kazan! (5 combo = 2x)
            </p>
          </div>
        </div>
      </div>

      <!-- Rule 4 -->
      <div class="bg-white rounded-lg p-3 sm:p-4">
        <div class="flex items-start gap-3">
          <span class="text-2xl sm:text-3xl">⏱️</span>
          <div>
            <h4 class="font-bold text-gray-800 mb-1">Zamana Karşı</h4>
            <p class="text-xs sm:text-sm text-gray-600">
              Süre bitince oyun biter. Hızlan ve maksimum puan topla!
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Points Info -->
    <div class="bg-white rounded-lg p-3 sm:p-4">
      <h4 class="font-bold text-gray-800 mb-2 text-center">Puan Tablosu</h4>
      <div class="flex flex-wrap justify-center gap-2 sm:gap-3">
        <span class="px-3 py-1 bg-gray-100 rounded-full text-xs sm:text-sm">🎯 +10</span>
        <span class="px-3 py-1 bg-gray-100 rounded-full text-xs sm:text-sm">⭐ +15</span>
        <span class="px-3 py-1 bg-gray-100 rounded-full text-xs sm:text-sm">💎 +20</span>
        <span class="px-3 py-1 bg-gray-100 rounded-full text-xs sm:text-sm">🔥 +25</span>
        <span class="px-3 py-1 bg-gray-100 rounded-full text-xs sm:text-sm">⚡ +30</span>
        <span class="px-3 py-1 bg-red-100 rounded-full text-xs sm:text-sm">💣 -20</span>
      </div>
    </div>
  </div>
</template>
