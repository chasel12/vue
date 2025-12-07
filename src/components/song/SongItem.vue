<template>
  <div class="song-item" @click="$emit('play', song)">
    <div class="cover"><img :src="song.coverUrl" :alt="song.title" /></div>
    <div class="info">
      <div class="title">{{ song.title }}</div>
      <div class="artist">{{ song.artist }} - {{ song.album }}</div>
    </div>
    <div class="actions">
      <PlayButton @click.stop="$emit('play', song)" />
      <el-button link @click.stop="$emit('add', song)">添加</el-button>
    </div>
  </div>
</template>

<script setup>
import PlayButton from '@/components/common/PlayButton.vue'
defineProps({ song: { type: Object, required: true } })
</script>

<style scoped lang="scss">
.song-item {
  display: grid;
  grid-template-columns: 56px 1fr auto;
  gap: 12px;
  align-items: center;
  padding: 10px 12px;
  border-radius: 12px;
  transition: all .2s;
}
.song-item:hover { background: rgba(0,0,0,0.04) }
.cover { width: 56px; height: 56px; border-radius: 8px; overflow: hidden }
.cover img { width: 100%; height: 100%; object-fit: cover }
.title { font-weight: 600 }
.artist { font-size: 12px; color: #888 }
</style>
