<template>
  <div class="search-bar">
    <el-input
      v-model="searchKeyword"
      placeholder="搜索歌曲、歌手或专辑"
      class="search-input"
      @keyup.enter="handleSearch"
    >
      <template #append>
        <el-button :icon="Search" @click="handleSearch" />
      </template>
    </el-input>
    
    <div v-if="showResults && searchResults.length > 0" class="search-results">
      <div 
        v-for="song in searchResults" 
        :key="song.id"
        class="search-result-item"
        @click="playSong(song)"
      >
        <div class="song-info">
          <div class="song-title">{{ song.title }}</div>
          <div class="song-artist">{{ song.artist }} - {{ song.album }}</div>
        </div>
        <el-button 
          type="primary" 
          link 
          :icon="Plus"
          @click.stop="addToPlaylist(song)"
        />
      </div>
    </div>
    
    <div 
      v-else-if="showResults && searchKeyword && searchResults.length === 0" 
      class="search-no-results"
    >
      没有找到相关歌曲
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { Search, Plus } from '@element-plus/icons-vue'
import { searchSongs } from '@/api/mockApi'
import { usePlayerStore } from '@/stores/player'

const playerStore = usePlayerStore()
const searchKeyword = ref('')
const searchResults = ref([])
const showResults = ref(false)
const searchLoading = ref(false)
let debounceTimer = null
const debounceDelay = 300

// 搜索歌曲
const handleSearch = async () => {
  if (!searchKeyword.value.trim()) {
    searchResults.value = []
    showResults.value = false
    return
  }
  
  searchLoading.value = true
  try {
    const res = await searchSongs(searchKeyword.value)
    if (res.code === 200) {
      searchResults.value = res.data
      showResults.value = true
    }
  } catch (error) {
    console.error('搜索失败:', error)
  } finally {
    searchLoading.value = false
  }
}

// 点击搜索结果播放歌曲
const playSong = (song) => {
  playerStore.playSong(song)
  showResults.value = false
  searchKeyword.value = ''
}

// 添加到播放列表
const addToPlaylist = (song) => {
  playerStore.addToPlaylist(song)
}

// 监听搜索关键词变化，如果为空则隐藏结果
watch(searchKeyword, (newVal) => {
  if (debounceTimer) clearTimeout(debounceTimer)
  if (!newVal || newVal.trim().length < 2) {
    showResults.value = false
    searchResults.value = []
    return
  }
  debounceTimer = setTimeout(() => {
    handleSearch()
  }, debounceDelay)
})

// 点击其他地方隐藏搜索结果
document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-bar')) {
    showResults.value = false
  }
})
</script>

<style lang="scss" scoped>
.search-bar {
  position: relative;
  width: 100%;
  max-width: 500px;
  margin: 0 auto 30px;
  
  .search-input {
    :deep(.el-input-group__append) {
      background: #667eea;
      border-color: #667eea;
      
      .el-button {
        color: white;
      }
    }
  }
  
  .search-results {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: white;
    border-radius: 8px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
    z-index: 100;
    max-height: 300px;
    overflow-y: auto;
    margin-top: 5px;
    
    .search-result-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 16px;
      cursor: pointer;
      border-bottom: 1px solid #f0f0f0;
      transition: background 0.2s;
      
      &:hover {
        background: #f5f7fa;
      }
      
      &:last-child {
        border-bottom: none;
      }
      
      .song-info {
        flex: 1;
        
        .song-title {
          font-weight: 500;
          margin-bottom: 4px;
          color: #333;
        }
        
        .song-artist {
          font-size: 12px;
          color: #999;
        }
      }
    }
  }
  
  .search-no-results {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: white;
    border-radius: 8px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
    z-index: 100;
    padding: 20px;
    text-align: center;
    color: #999;
    margin-top: 5px;
  }
}
</style>
