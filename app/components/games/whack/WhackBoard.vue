<template>
  <div 
    class="relative w-full bg-linear-to-br from-orange-100 to-red-100 rounded-2xl overflow-hidden cursor-crosshair select-none"
    style="aspect-ratio: 16 / 10; min-height: 400px;"
    @click="handleMiss"
  >
    <!-- Background Pattern -->
    <div class="absolute inset-0 opacity-20">
      <div class="grid grid-cols-5 grid-rows-5 h-full w-full">
        <div v-for="i in 25" :key="i" class="border border-orange-300"></div>
      </div>
    </div>

    <!-- Targets -->
    <TransitionGroup name="target">
      <div
        v-for="target in targets"
        :key="target.id"
        v-show="target.isActive"
        :style="{
          left: `${target.x}%`,
          top: `${target.y}%`
        }"
        :class="[
          'absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer',
          'transition-all duration-200',
          target.isHit ? 'scale-0' : 'scale-100 hover:scale-110'
        ]"
        @click.stop="handleHit(target.id)"
      >
        <!-- Target Circle -->
        <div 
          :class="[
            'relative w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center',
            'shadow-lg transform transition-all duration-200',
            target.points > 0 
              ? 'bg-white border-4 border-orange-500 hover:border-red-500' 
              : 'bg-black border-4 border-red-600 animate-pulse',
            target.isHit && 'animate-ping'
          ]"
        >
          <!-- Emoji -->
          <span class="text-3xl sm:text-4xl">{{ target.emoji }}</span>

          <!-- Points Badge -->
          <div 
            v-if="!target.isHit"
            :class="[
              'absolute -top-2 -right-2 w-7 h-7 rounded-full flex items-center justify-center',
              'text-xs font-bold text-white shadow-md',
              target.points > 0 ? 'bg-green-500' : 'bg-red-600'
            ]"
          >
            {{ target.points > 0 ? `+${target.points}` : target.points }}
          </div>

          <!-- Hit Effect -->
          <div 
            v-if="target.isHit"
            class="absolute inset-0 rounded-full bg-yellow-400 animate-ping"
          ></div>
        </div>

        <!-- Ripple Effect -->
        <div 
          v-if="target.isActive && !target.isHit"
          class="absolute inset-0 rounded-full border-2 border-orange-400 animate-ping"
          style="animation-duration: 1.5s;"
        ></div>
      </div>
    </TransitionGroup>

    <!-- Click Effect -->
    <div 
      v-for="effect in clickEffects"
      :key="effect.id"
      :style="{
        left: `${effect.x}px`,
        top: `${effect.y}px`
      }"
      class="absolute w-8 h-8 rounded-full border-2 border-red-500 animate-ping pointer-events-none"
    ></div>
  </div>
</template>

<script setup lang="ts">
import type { Target } from '~/types/game'

const props = defineProps<{
  targets: Target[]
}>()

const emit = defineEmits<{
  hit: [targetId: number]
  miss: []
}>()

interface ClickEffect {
  id: number
  x: number
  y: number
}

const clickEffects = ref<ClickEffect[]>([])
let effectIdCounter = 0

const handleHit = (targetId: number) => {
  emit('hit', targetId)
}

const handleMiss = (event: MouseEvent) => {
  // Sadece background'a tıklandığında miss sayılsın
  if ((event.target as HTMLElement).classList.contains('cursor-crosshair')) {
    emit('miss')
    
    // Click effect ekle
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    
    const effect: ClickEffect = {
      id: effectIdCounter++,
      x,
      y
    }
    
    clickEffects.value.push(effect)
    
    // Effect'i 1 saniye sonra kaldır
    setTimeout(() => {
      const index = clickEffects.value.findIndex(e => e.id === effect.id)
      if (index !== -1) {
        clickEffects.value.splice(index, 1)
      }
    }, 1000)
  }
}
</script>

<style scoped>
.target-enter-active {
  animation: pop-in 0.3s ease-out;
}

.target-leave-active {
  animation: pop-out 0.2s ease-in;
}

@keyframes pop-in {
  0% {
    transform: translate(-50%, -50%) scale(0);
    opacity: 0;
  }
  50% {
    transform: translate(-50%, -50%) scale(1.2);
  }
  100% {
    transform: translate(-50%, -50%) scale(1);
    opacity: 1;
  }
}

@keyframes pop-out {
  0% {
    transform: translate(-50%, -50%) scale(1);
    opacity: 1;
  }
  100% {
    transform: translate(-50%, -50%) scale(0);
    opacity: 0;
  }
}
</style>
