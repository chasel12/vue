<template>
  <div class="card" :style="style">
    <slot />
  </div>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({
  blur: { type: Number, default: 10 },
  gradient: { type: String, default: 'linear-gradient(135deg, rgba(102,126,234,0.2), rgba(118,75,162,0.2))' }
})
const style = computed(() => ({
  background: props.gradient,
  backdropFilter: `blur(${props.blur}px)`
}))
</script>

<style scoped lang="scss">
.card {
  border-radius: 16px;
  box-shadow: 0 12px 32px rgba(0,0,0,0.15);
  padding: 16px;
}
</style>
