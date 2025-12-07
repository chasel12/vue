<template>
  <div class="search-page">
    <div class="search-header">
      <el-input v-model="kw" placeholder="搜索歌曲、歌手或专辑" @keyup.enter="doSearch">
        <template #append>
          <el-button :icon="Search" @click="doSearch" />
        </template>
      </el-input>
    </div>
    <div class="search-suggestions" v-if="suggestions.length && kw">
      <Card>
        <div class="suggest-title">搜索建议</div>
        <div class="suggest-list">
          <el-tag v-for="s in suggestions" :key="s.keyword" @click="applySuggestion(s.keyword)" class="tag">{{ s.keyword }}</el-tag>
        </div>
      </Card>
    </div>
    <div class="search-history">
      <Card>
        <div class="suggest-title">搜索历史</div>
        <div class="suggest-list">
          <el-tag v-for="h in history" :key="h" @click="applySuggestion(h)" class="tag">{{ h }}</el-tag>
          <el-button link @click="clearHistory">清空</el-button>
        </div>
      </Card>
    </div>
    <div class="hot-search">
      <Card>
        <div class="suggest-title">热搜榜</div>
        <div class="hot-list">
          <div v-for="(h,i) in hotSearch" :key="h.keyword" class="hot-item" @click="applySuggestion(h.keyword)">
            <span class="index">{{ i+1 }}</span>
            <span class="kw">{{ h.keyword }}</span>
            <span class="score">{{ h.score }}</span>
          </div>
        </div>
      </Card>
    </div>
    <div class="search-results">
      <Card>
        <div class="suggest-title">搜索结果</div>
        <SongItem v-for="s in results" :key="s.id" :song="s" @play="play" @add="add"/>
      </Card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { Search } from '@element-plus/icons-vue'
import { searchSongs, getHotSearch, getSearchSuggestions } from '@/api/mockApi'
import Card from '@/components/common/Card.vue'
import SongItem from '@/components/song/SongItem.vue'
import { usePlayerStore } from '@/stores/player'
import type { Song, SearchSuggestion, HotSearchItem } from '@/types/music'

const kw = ref('')
const results = ref<Song[]>([])
const suggestions = ref<SearchSuggestion[]>([])
const hotSearch = ref<HotSearchItem[]>([])
const history = ref<string[]>(JSON.parse(localStorage.getItem('searchHistory') || '[]'))
const player = usePlayerStore()

const doSearch = async () => {
  if (!kw.value.trim()) return
  const res = await searchSongs(kw.value)
  if (res.code === 200) results.value = res.data
  if (!history.value.includes(kw.value)) history.value.unshift(kw.value)
  localStorage.setItem('searchHistory', JSON.stringify(history.value.slice(0, 10)))
}
const applySuggestion = (s: string) => { kw.value = s; doSearch() }
const clearHistory = () => { history.value = []; localStorage.setItem('searchHistory', '[]') }
const play = (song: Song) => player.playSong(song)
const add = (song: Song) => player.addToPlaylist(song)

watch(kw, async (v) => {
  if (!v || v.trim().length < 2) { suggestions.value = []; return }
  const res = await getSearchSuggestions(v)
  if (res.code === 200) suggestions.value = res.data
})

onMounted(async () => {
  const res = await getHotSearch()
  if (res.code === 200) hotSearch.value = res.data
})
</script>

<style scoped lang="scss">
.search-page { max-width: 1200px; margin: 0 auto; padding: 24px }
.search-header { margin-bottom: 16px }
.suggest-title { font-weight: 700; margin-bottom: 10px }
.suggest-list { display: flex; flex-wrap: wrap; gap: 8px; align-items: center }
.tag { cursor: pointer }
.hot-list { display: grid; gap: 8px }
.hot-item { display: grid; grid-template-columns: 24px 1fr 60px; gap: 8px; align-items: center; padding: 8px; border-radius: 8px }
.hot-item:hover { background: rgba(0,0,0,0.04) }
</style>
