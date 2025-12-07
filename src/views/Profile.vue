<template>
  <div class="profile-page">
    <div class="grid">
      <Card>
        <h2>最近播放</h2>
        <SongItem v-for="s in profile.recentPlays" :key="s.id" :song="s" @play="play" @add="add" />
      </Card>
      <Card>
        <h2>我喜欢</h2>
        <SongItem v-for="s in profile.likedSongs" :key="s.id" :song="s" @play="play" @add="add" />
      </Card>
      <Card>
        <h2>播放历史</h2>
        <SongItem v-for="s in profile.playHistory" :key="s.id" :song="s" @play="play" @add="add" />
      </Card>
      <Card>
        <h2>收藏的歌单</h2>
        <div class="playlist-grid">
          <div v-for="p in profile.favoritePlaylists" :key="p.id" class="playlist-card" @click="$router.push(`/playlist/${p.id}`)">
            <img :src="p.cover" :alt="p.name" />
            <div class="name">{{ p.name }}</div>
          </div>
        </div>
      </Card>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getUserProfileData } from '@/api/mockApi'
import Card from '@/components/common/Card.vue'
import SongItem from '@/components/song/SongItem.vue'
import { usePlayerStore } from '@/stores/player'
const profile = ref({ recentPlays: [], likedSongs: [], playHistory: [], favoritePlaylists: [] })
const player = usePlayerStore()
const play = (song) => player.playSong(song)
const add = (song) => player.addToPlaylist(song)
onMounted(async () => { const res = await getUserProfileData(); if (res.code === 200) profile.value = res.data })
</script>

<style scoped lang="scss">
.profile-page { max-width: 1200px; margin: 0 auto; padding: 24px }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(360px, 1fr)); gap: 16px }
.playlist-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 12px }
.playlist-card { cursor: pointer; border-radius: 12px; overflow: hidden; box-shadow: 0 8px 24px rgba(0,0,0,.1) }
.playlist-card img { width: 100%; height: 120px; object-fit: cover }
.playlist-card .name { padding: 8px; font-weight: 600 }
</style>
