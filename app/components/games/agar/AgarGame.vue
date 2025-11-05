<template>
  <div class="min-h-screen bg-linear-to-br from-purple-900 via-blue-900 to-indigo-900 py-4 sm:py-8 px-4">
    <div class="max-w-7xl mx-auto">
      <!-- Game Not Started -->
      <div v-if="!isPlaying && !isGameOver" class="max-w-2xl mx-auto">
        <Card padding="lg">
          <!-- Header -->
          <div class="text-center mb-6">
            <h1 class="text-4xl sm:text-5xl font-bold bg-linear-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-3">
              🔵 Cell Wars
            </h1>
            <p class="text-gray-600 text-sm sm:text-base">
              Agar.io tarzı hücre yeme oyunu! Büyü, rakipleri ye, lider ol!
            </p>
          </div>

          <!-- Instructions -->
          <div class="bg-blue-50 rounded-xl p-4 sm:p-6 mb-6">
            <h2 class="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              🎮 <span>Nasıl Oynanır?</span>
            </h2>
            <div class="grid sm:grid-cols-2 gap-3 sm:gap-4">
              <div class="flex items-start gap-3">
                <div class="shrink-0 w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                  1
                </div>
                <div>
                  <h3 class="font-semibold text-gray-800 mb-1">Hareket Et</h3>
                  <p class="text-sm text-gray-600">Mouse veya parmağınla hareket yönünü belirle</p>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <div class="shrink-0 w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                  2
                </div>
                <div>
                  <h3 class="font-semibold text-gray-800 mb-1">Yem Topla</h3>
                  <p class="text-sm text-gray-600">Küçük renkli noktaları toplayarak büyü</p>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <div class="shrink-0 w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                  3
                </div>
                <div>
                  <h3 class="font-semibold text-gray-800 mb-1">Rakipleri Ye</h3>
                  <p class="text-sm text-gray-600">Senden küçük bot'ları yiyerek dev ol</p>
                </div>
              </div>

              <div class="flex items-start gap-3">
                <div class="shrink-0 w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                  4
                </div>
                <div>
                  <h3 class="font-semibold text-gray-800 mb-1">Kaç!</h3>
                  <p class="text-sm text-gray-600">Senden büyük bot'lardan uzak dur, yenilirsin!</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Tips -->
          <div class="bg-linear-to-r from-yellow-50 to-orange-50 rounded-xl p-4 mb-6 border-l-4 border-yellow-500">
            <h3 class="font-bold text-gray-800 mb-2 flex items-center gap-2">
              💡 <span>Stratejiler</span>
            </h3>
            <ul class="space-y-2 text-sm text-gray-600">
              <li>• <strong>Başlangıç:</strong> Önce yemlere odaklan, hızlı büyü</li>
              <li>• <strong>Orta Oyun:</strong> Küçük bot'ları avla, büyüklerden kaç</li>
              <li>• <strong>Son Oyun:</strong> Büyüdükçe yavaşlarsın, dikkatli ol!</li>
            </ul>
          </div>

          <!-- Start Button -->
          <Button variant="success" size="lg" full-width @click="handleStart">
            🎮 Oyunu Başlat
          </Button>
        </Card>
      </div>

      <!-- Game Playing -->
      <div v-else-if="isPlaying" class="h-[calc(100vh-8rem)]">
        <AgarCanvas
          :player="player"
          :cells="cells"
          :foods="foods"
          :stats="stats"
          :leaderboard="leaderboard"
          :world-width="worldWidth"
          :world-height="worldHeight"
          :is-playing="isPlaying"
          @mouse-move="updateMousePosition"
          @update="update"
        />
      </div>

      <!-- Game Over -->
      <div v-else-if="isGameOver" class="max-w-2xl mx-auto">
        <Card padding="lg">
          <div class="text-center space-y-6">
            <div>
              <div class="text-6xl mb-4">💀</div>
              <h2 class="text-3xl sm:text-4xl font-bold text-gray-800 mb-2">
                Yenildin!
              </h2>
              <p class="text-gray-600">
                Daha büyük bir bot seni yedi. Tekrar dene!
              </p>
            </div>

            <!-- Final Stats -->
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div class="bg-blue-50 rounded-xl p-4">
                <div class="text-3xl font-black text-blue-600">{{ stats.maxMass }}</div>
                <div class="text-sm text-gray-600 mt-1">En Yüksek Kütle</div>
              </div>
              <div class="bg-green-50 rounded-xl p-4">
                <div class="text-3xl font-black text-green-600">{{ stats.kills }}</div>
                <div class="text-sm text-gray-600 mt-1">Öldürme</div>
              </div>
              <div class="bg-purple-50 rounded-xl p-4">
                <div class="text-3xl font-black text-purple-600">{{ stats.timeAlive }}s</div>
                <div class="text-sm text-gray-600 mt-1">Hayatta Kalma</div>
              </div>
              <div class="bg-orange-50 rounded-xl p-4">
                <div class="text-3xl font-black text-orange-600">{{ finalRank }}</div>
                <div class="text-sm text-gray-600 mt-1">Sıralama</div>
              </div>
            </div>

            <!-- Actions -->
            <div class="flex flex-col sm:flex-row gap-3">
              <Button variant="success" size="lg" full-width @click="handleRestart">
                🔄 Tekrar Oyna
              </Button>
              <Button variant="outline" size="lg" full-width @click="goBack">
                ← Ana Menü
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const router = useRouter()
const {
  player,
  cells,
  foods,
  stats,
  isPlaying,
  isGameOver,
  leaderboard,
  worldWidth,
  worldHeight,
  startGame,
  update,
  updateMousePosition,
  reset
} = useAgarGame()

const finalRank = computed(() => {
  const entry = leaderboard.value.find(e => e.isPlayer)
  return entry ? `#${entry.rank}` : '-'
})

const handleStart = () => {
  startGame()
}

const handleRestart = () => {
  reset()
  startGame()
}

const goBack = () => {
  reset()
  router.push('/')
}
</script>
