<template>
  <div class="min-h-screen bg-linear-to-br from-purple-500 via-indigo-500 to-blue-500 py-8 sm:py-12 px-4">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="text-center mb-8 sm:mb-12">
        <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-3 sm:mb-4 drop-shadow-lg">
          🎮 Oyun Merkezi
        </h1>
        <p class="text-lg sm:text-xl text-white/90 drop-shadow">
          En eğlenceli oyunları keşfet ve oyna!
        </p>
      </div>

      <!-- Games Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        <GameCard
          v-for="game in games"
          :key="game.id"
          :game="game"
        />
      </div>

      <!-- Coming Soon -->
      <div class="mt-8 sm:mt-12 text-center">
        <Card padding="lg">
          <div class="space-y-3 sm:space-y-4">
            <h2 class="text-2xl sm:text-3xl font-bold text-gray-800">
              🚀 Yakında Daha Fazla Oyun!
            </h2>
            <p class="text-sm sm:text-base text-gray-600">
              Yeni oyunlar eklemeye devam ediyoruz. Takipte kalın!
            </p>
            <div class="flex flex-wrap justify-center gap-2 sm:gap-3 pt-3 sm:pt-4">
              <span class="px-3 sm:px-4 py-1.5 sm:py-2 bg-gray-100 text-gray-600 rounded-full text-xs sm:text-sm">
                🎯 Sayı Tahmin
              </span>
              <span class="px-3 sm:px-4 py-1.5 sm:py-2 bg-gray-100 text-gray-600 rounded-full text-xs sm:text-sm">
                🃏 Kart Oyunu
              </span>
              <span class="px-3 sm:px-4 py-1.5 sm:py-2 bg-gray-100 text-gray-600 rounded-full text-xs sm:text-sm">
                🎵 Müzik Tahmin
              </span>
              <span class="px-3 sm:px-4 py-1.5 sm:py-2 bg-gray-100 text-gray-600 rounded-full text-xs sm:text-sm">
                🧩 Bulmaca
              </span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { GameInfo } from '~/types/game'

const games = ref<GameInfo[]>([
  {
    id: 'pokemon',
    title: 'Pokemon Tahmin',
    description: 'Siluetten Pokemon\'u tahmin et! Tüm nesilleri kapsayan eğlenceli bir tahmin oyunu.',
    icon: '⚡',
    color: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
    route: '/games/pokemon',
    difficulty: 'easy',
    category: 'Tahmin'
  },
  {
    id: 'quiz',
    title: 'Bilgi Yarışması',
    description: 'Genel kültür soruları ile bilgini test et! Zamana karşı yarış ve en yüksek puanı topla.',
    icon: '🧠',
    color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    route: '/games/quiz',
    difficulty: 'medium',
    category: 'Bilgi'
  },
  {
    id: 'movie',
    title: 'Film Tahmin',
    description: 'Posterden filmi tahmin et! İpuçları kullan ve bonus puanlar kazan.',
    icon: '🎬',
    color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    route: '/games/movie',
    difficulty: 'medium',
    category: 'Eğlence'
  },
  {
    id: 'flag',
    title: 'Bayrak Tahmin',
    description: 'Bayrakları tanıyabilir misin? Zorluk seviyesi seç ve dünya coğrafyasını test et!',
    icon: '🌍',
    color: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
    route: '/games/flag',
    difficulty: 'medium',
    category: 'Eğitim'
  },
  {
    id: 'whack',
    title: 'Hedef Vurma',
    description: 'Hedefe tıkla, puanını topla! Bombalara dikkat et, combo yap ve en yüksek skoru kır!',
    icon: '🎯',
    color: 'linear-gradient(135deg, #FA8BFF 0%, #2BD2FF 50%, #2BFF88 100%)',
    route: '/games/whack',
    difficulty: 'easy',
    category: 'Aksiyon'
  },
  {
    id: '2048',
    title: '2048',
    description: 'Karoları birleştir ve 2048\'e ulaş! Strateji kur, en yüksek skoru kır!',
    icon: '🎲',
    color: 'linear-gradient(135deg, #FFA500 0%, #FF6347 100%)',
    route: '/games/2048',
    difficulty: 'medium',
    category: 'Puzzle'
  },
  {
    id: 'agar',
    title: 'Cell Wars',
    description: 'Agar.io tarzı oyun! Yemleri topla, rakipleri ye ve en büyük hücre ol!',
    icon: '🔵',
    color: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
    route: '/games/agar',
    difficulty: 'medium',
    category: 'Aksiyon'
  }
])

// SEO
useHead({
  title: 'Oyun Merkezi - Ücretsiz Online Oyunlar',
  meta: [
    {
      name: 'description',
      content: 'En eğlenceli ücretsiz online oyunları oyna! Pokemon tahmin, quiz ve daha fazlası.'
    }
  ]
})
</script>
