<template>
  <div class="home-page">
    <div class="page-header">
      <h1>发现音乐</h1>
    </div>
     <SearchBar />
    <BannerCarousel />
    <div class="content-container">
      
      <!-- 推荐歌单 -->
      <div class="section">
        <h2 class="section-title">推荐歌单</h2>
        <div class="playlist-grid" v-loading="playlistsLoading">
          <div
            v-for="playlist in playlists"
            :key="playlist.id"
            class="playlist-card"
            @click="goToPlaylist(playlist.id)"
          >
            <div class="playlist-cover">
              <img :src="playlist.cover" :alt="playlist.name" />
              <div class="playlist-overlay">
                <el-icon :size="40" color="#fff">
                  <VideoPlay />
                </el-icon>
              </div>
            </div>
            <div class="playlist-info">
              <div class="playlist-name">{{ playlist.name }}</div>
              <div class="playlist-desc">{{ playlist.description }}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 热门歌曲 -->
      <div class="section">
        <h2 class="section-title">热门歌曲</h2>
        <SongList :songs="hotSongs" v-loading="songsLoading" />
      </div>

      <!-- 新歌速递 -->
      <div class="section">
        <h2 class="section-title">新歌速递</h2>
        <div class="new-songs" v-loading="newSongsLoading">
          <SongItem v-for="s in newSongs" :key="s.id" :song="s" @play="handlePlay" @add="handleAdd" />
        </div>
      </div>

      <!-- 排行榜 -->
      <div class="section">
        <h2 class="section-title">排行榜</h2>
        <div class="charts" v-loading="rankingsLoading">
          <Card v-for="c in rankings" :key="c.id" class="chart-card">
            <div class="chart-title">{{ c.name }}</div>
            <div>
              <SongItem v-for="s in c.songs.slice(0,5)" :key="s.id" :song="s" @play="handlePlay" @add="handleAdd" />
            </div>
          </Card>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getPlaylists, getSongList, getNewSongs, getRankings } from '@/api/mockApi'
import SongList from '@/components/song/SongList.vue'
import { VideoPlay } from '@element-plus/icons-vue'
import BannerCarousel from '@/components/BannerCarousel/BannerCarousel.vue' // 添加这一行导入语句
import SearchBar from '@/components/Search/SearchBar.vue'
import Card from '@/components/common/Card.vue'
import SongItem from '@/components/song/SongItem.vue'
import { usePlayerStore } from '@/stores/player'


const router = useRouter()

const playlists = ref([])
const hotSongs = ref([])
const playlistsLoading = ref(false)
const songsLoading = ref(false)
const newSongs = ref([])
const newSongsLoading = ref(false)
const rankings = ref([])
const rankingsLoading = ref(false)
const playerStore = usePlayerStore()

const goToPlaylist = (id) => {
  router.push(`/playlist/${id}`)
}

const loadPlaylists = async () => {
  playlistsLoading.value = true
  try {
    const res = await getPlaylists()
    if (res.code === 200) {
      playlists.value = res.data
    }
  } catch (error) {
    console.error('加载歌单失败:', error)
  } finally {
    playlistsLoading.value = false
  }
}

const loadHotSongs = async () => {
  songsLoading.value = true
  try {
    const res = await getSongList()
    if (res.code === 200) {
      // 取前6首作为热门歌曲
      hotSongs.value = res.data.slice(0, 9)
    }
  } catch (error) {
    console.error('加载歌曲失败:', error)
  } finally {
    songsLoading.value = false
  }
}

const loadNewSongs = async () => {
  newSongsLoading.value = true
  try {
    const res = await getNewSongs()
    if (res.code === 200) {
      newSongs.value = res.data
    }
  } finally {
    newSongsLoading.value = false
  }
}

const loadRankings = async () => {
  rankingsLoading.value = true
  try {
    const res = await getRankings()
    if (res.code === 200) rankings.value = res.data
  } finally {
    rankingsLoading.value = false
  }
}

const handlePlay = (song) => { playerStore.playSong(song) }
const handleAdd = (song) => { playerStore.addToPlaylist(song) }

onMounted(() => {
  loadPlaylists()
  loadHotSongs()
  loadNewSongs()
  loadRankings()
})
</script>

<style lang="scss" scoped>
.home-page {
  min-height: calc(100vh - 80px);
  padding: 30px 20px;
  background: #ffffff;
  color: #333;

  .page-header {
    margin-bottom: 40px;

    h1 {
      font-size: 36px;
      font-weight: 700;
      margin: 0;
      color: #333;
    }
  }

  .content-container {
    max-width: 1400px;
    margin: 0 auto;

    .section {
      margin-bottom: 50px;

      .section-title {
        font-size: 26px;
        font-weight: 600;
        margin-bottom: 25px;
        padding-bottom: 12px;
        border-bottom: 2px solid rgba(0, 0, 0, 0.1);
        color: #333;
        position: relative;
        
        &::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 60px;
          height: 2px;
          background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
        }
      }

      .playlist-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        gap: 20px;

        .playlist-card {
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

          &:hover {
            transform: translateY(-8px) scale(1.02);

            .playlist-cover {
              box-shadow: 0 12px 40px rgba(102, 126, 234, 0.4);
              
              .playlist-overlay {
                opacity: 1;
              }
            }
          }

          .playlist-cover {
            position: relative;
            width: 100%;
            aspect-ratio: 1;
            border-radius: 12px;
            overflow: hidden;
            margin-bottom: 12px;
            background: #f5f5f5;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

            img {
              width: 100%;
              height: 100%;
              object-fit: cover;
              transition: transform 0.3s;
            }

            .playlist-overlay {
              position: absolute;
              top: 0;
              left: 0;
              right: 0;
              bottom: 0;
              background: linear-gradient(135deg, rgba(102, 126, 234, 0.8) 0%, rgba(118, 75, 162, 0.8) 100%);
              display: flex;
              align-items: center;
              justify-content: center;
              opacity: 0;
              transition: opacity 0.3s;
              backdrop-filter: blur(2px);
              
              .el-icon {
                transform: scale(0.8);
                transition: transform 0.3s;
              }
            }
            
            &:hover {
              img {
                transform: scale(1.1);
              }
              
              .playlist-overlay .el-icon {
                transform: scale(1);
              }
            }
          }

          .playlist-info {
            .playlist-name {
              font-size: 14px;
              font-weight: 500;
              margin-bottom: 4px;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }

            .playlist-desc {
              font-size: 12px;
              color: #999;
              overflow: hidden;
              text-overflow: ellipsis;
              white-space: nowrap;
            }
          }
        }
      }
      .new-songs { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 12px }
      .charts { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 16px }
      .chart-card .chart-title { font-weight: 700; margin-bottom: 8px }
    }
  }
}

@media (max-width: 768px) {
  .home-page {
    padding: 15px;

    .content-container {
      .section {
        .playlist-grid {
          grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
          gap: 15px;
        }
      }
    }
  }
}
</style>


