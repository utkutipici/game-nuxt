<template>
  <div :class="cardClasses">
    <slot />
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  padding?: 'none' | 'sm' | 'md' | 'lg'
  shadow?: boolean
  hover?: boolean
}>()

const cardClasses = computed(() => {
  const base = 'bg-white rounded-2xl'
  
  const paddings = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8'
  }
  
  const shadow = props.shadow !== false ? 'shadow-xl' : ''
  const hover = props.hover ? 'hover:shadow-2xl hover:-translate-y-1 transition-all duration-300' : ''
  
  return [
    base,
    paddings[props.padding || 'md'],
    shadow,
    hover
  ].join(' ')
})
</script>
