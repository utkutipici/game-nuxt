<template>
  <div class="space-y-4">
    <div class="bg-blue-50 rounded-xl p-4 sm:p-6">
      <h2 class="text-xl sm:text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        🎮 <span>Nasıl Oynanır?</span>
      </h2>
      <div class="grid sm:grid-cols-2 gap-3 sm:gap-4">
        <div class="flex items-start gap-3">
          <div class="shrink-0 w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold text-lg">
            1
          </div>
          <div>
            <h3 class="font-semibold text-gray-800 mb-1">Karoları Birleştir</h3>
            <p class="text-sm text-gray-600">Aynı sayıdaki karoları birleştirerek daha büyük sayılar oluştur</p>
          </div>
        </div>

        <div class="flex items-start gap-3">
          <div class="shrink-0 w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center text-white font-bold text-lg">
            2
          </div>
          <div>
            <h3 class="font-semibold text-gray-800 mb-1">2048'e Ulaş</h3>
            <p class="text-sm text-gray-600">Karoları birleştirerek 2048 sayısına ulaşmaya çalış</p>
          </div>
        </div>

        <div class="flex items-start gap-3">
          <div class="shrink-0 w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center text-white font-bold text-lg">
            3
          </div>
          <div>
            <h3 class="font-semibold text-gray-800 mb-1">Hareket Et</h3>
            <p class="text-sm text-gray-600">Ok tuşları veya kaydırma hareketleriyle oyna</p>
          </div>
        </div>

        <div class="flex items-start gap-3">
          <div class="shrink-0 w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center text-white font-bold text-lg">
            4
          </div>
          <div>
            <h3 class="font-semibold text-gray-800 mb-1">Strateji Kur</h3>
            <p class="text-sm text-gray-600">Tahta dolmadan en yüksek skoru almaya çalış</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Tips -->
    <div class="bg-linear-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border-l-4 border-yellow-500">
      <h3 class="font-bold text-gray-800 mb-2 flex items-center gap-2">
        💡 <span>İpucu</span>
      </h3>
      <p class="text-sm text-gray-600">
        En büyük karoyu bir köşede tutmaya çalış ve sürekli aynı yönde hareket et. Bu strateji daha yüksek skorlara ulaşmanı sağlar!
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>
