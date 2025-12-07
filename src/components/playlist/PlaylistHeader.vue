<template>
  <div class="playlist-header">
    <div class="cover"><img :src="cover" :alt="name" /></div>
    <div class="meta">
      <h1 class="name">{{ name }}</h1>
      <p class="desc">{{ description }}</p>
      <slot name="actions" />
    </div>
  </div>
</template>

<script setup>
defineProps({
  cover: { type: String, required: true },
  name: { type: String, required: true },
  description: { type: String, default: '' }
})
</script>

<style scoped lang="scss">
.playlist-header { display: flex; gap: 24px; padding-bottom: 24px }
.cover { width: 220px; height: 220px; border-radius: 16px; overflow: hidden; box-shadow: 0 12px 32px rgba(0,0,0,.2) }
.cover img { width: 100%; height: 100%; object-fit: cover }
.name { margin: 0 0 8px 0; font-size: 32px; font-weight: 700 }
.desc { margin: 0; color: #666 }
</style>
