<template>
  <div class="playlist-page">
    <div v-loading="loading" class="playlist-container">
      <div v-if="playlistDetail" class="playlist-header">
        <div class="playlist-cover-large">
          <img :src="playlistDetail.cover" :alt="playlistDetail.name" />
        </div>
        <div class="playlist-info">
          <h1 class="playlist-name">{{ playlistDetail.name }}</h1>
          <p class="playlist-description">{{ playlistDetail.description }}</p>
          <div class="playlist-meta">
            <span>共 {{ playlistDetail.songs?.length || 0 }} 首歌曲</span>
          </div>
          <div class="playlist-actions">
            <el-button
              type="primary"
              :icon="VideoPlay"
              @click="playAll"
              :disabled="!playlistDetail.songs || playlistDetail.songs.length === 0"
            >
              播放全部
            </el-button>
          </div>
        </div>
      </div>

      <div v-if="playlistDetail && playlistDetail.songs" class="playlist-songs">
        <SongList :songs="playlistDetail.songs" />
      </div>

      <div v-else-if="!loading" class="empty-state">
        <p>歌单不存在或已删除</p>
        <el-button @click="$router.push('/')">返回首页</el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { usePlayerStore } from '@/stores/player'
import { getPlaylistDetail } from '@/api/mockApi'
import SongList from '@/components/song/SongList.vue'
import { VideoPlay } from '@element-plus/icons-vue'

const route = useRoute()
const playerStore = usePlayerStore()

const playlistDetail = ref(null)
const loading = ref(false)

const loadPlaylistDetail = async () => {
  loading.value = true
  try {
    const res = await getPlaylistDetail(route.params.id)
    if (res.code === 200) {
      playlistDetail.value = res.data
    }
  } catch (error) {
    console.error('加载歌单详情失败:', error)
  } finally {
    loading.value = false
  }
}

const playAll = () => {
  if (playlistDetail.value && playlistDetail.value.songs) {
    // 清空当前播放列表并添加所有歌曲
    playerStore.clearPlaylist()
    playlistDetail.value.songs.forEach(song => {
      playerStore.addToPlaylist(song)
    })
    // 播放第一首
    if (playlistDetail.value.songs.length > 0) {
      playerStore.playSong(playlistDetail.value.songs[0])
    }
  }
}

onMounted(() => {
  loadPlaylistDetail()
})
</script>

<style lang="scss" scoped>
.playlist-page {
  min-height: calc(100vh - 80px);
  padding: 30px 20px;
  background: #ffffff;
  color: #333;

  .playlist-container {
    max-width: 1400px;
    margin: 0 auto;

    .playlist-header {
      display: flex;
      gap: 30px;
      margin-bottom: 40px;
      padding-bottom: 30px;
      border-bottom: 2px solid rgba(0, 0, 0, 0.1);

      .playlist-cover-large {
        flex-shrink: 0;
        width: 220px;
        height: 220px;
        border-radius: 16px;
        overflow: hidden;
        box-shadow: 0 12px 40px rgba(102, 126, 234, 0.4);
        transition: transform 0.3s ease;

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        
        &:hover {
          transform: scale(1.02);
          box-shadow: 0 16px 50px rgba(102, 126, 234, 0.5);
        }
      }

      .playlist-info {
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: center;

        .playlist-name {
          font-size: 36px;
          font-weight: 700;
          margin: 0 0 12px 0;
          color: #333;
        }

        .playlist-description {
          font-size: 16px;
          color: #666;
          margin: 0 0 16px 0;
        }

        .playlist-meta {
          font-size: 14px;
          color: #999;
          margin-bottom: 20px;
        }

        .playlist-actions {
          margin-top: auto;
        }
      }
    }

    .playlist-songs {
      margin-top: 20px;
    }

    .empty-state {
      text-align: center;
      padding: 60px 0;
      color: rgba(255, 255, 255, 0.6);
    }
  }
}

@media (max-width: 768px) {
  .playlist-page {
    padding: 15px;

    .playlist-container {
      .playlist-header {
        flex-direction: column;
        align-items: center;
        text-align: center;

        .playlist-cover-large {
          width: 150px;
          height: 150px;
        }

        .playlist-info {
          .playlist-name {
            font-size: 24px;
          }
        }
      }
    }
  }
}
</style>


