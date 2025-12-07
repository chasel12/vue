<template>
  <div class="player-page">
    <!-- 返回按钮 -->
    <div class="player-header">
      <el-button
        :icon="ArrowLeft"
        circle
        @click="goBack"
        class="back-button"
        title="返回"
      />
    </div>
    
    <div v-if="currentSong" class="player-page-content">
      <!-- 左侧：歌曲封面和歌词 -->
      <div class="player-left">
        <div class="song-cover-large" :class="{ playing }">
          <img :src="currentSong.coverUrl" :alt="currentSong.title" />
        </div>
        <div class="song-info-large">
          <h2 class="song-title">{{ currentSong.title }}</h2>
          <p class="song-artist">{{ currentSong.artist }}</p>
          <p class="song-album">{{ currentSong.album }}</p>
        </div>
      </div>

      <!-- 右侧：歌词面板 -->
      <div class="player-right">
        <div class="lyrics-wrapper">
          <KaraokeLyrics :lyrics="currentSong.lyrics" :current-time="currentTime" />
        </div>
      </div>
    </div>

    <div v-else class="empty-player">
      <p>暂无播放歌曲</p>
      <el-button type="primary" @click="$router.push('/')">
        去发现音乐
      </el-button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { usePlayerStore } from '@/stores/player'
import { ArrowLeft } from '@element-plus/icons-vue'
import KaraokeLyrics from '@/components/player/KaraokeLyrics.vue'
import { useThemeColor } from '@/composables/useThemeColor'

const router = useRouter()
const playerStore = usePlayerStore()

const currentSong = computed(() => playerStore.currentSong)
const currentTime = computed(() => playerStore.currentTime)
const playing = computed(() => playerStore.playing)
const bgColor = ref('rgba(102,126,234,0.5)')
const { extract } = useThemeColor()
watch(currentSong, async (s) => { if (s) bgColor.value = await extract(s.coverUrl) })

const goBack = () => {
  router.back()
}
</script>

<style lang="scss" scoped>
.player-page {
  min-height: calc(100vh - 80px);
  padding: 40px;
  background: radial-gradient(circle at 20% 20%, rgba(255,255,255,0.08), transparent),
              radial-gradient(circle at 80% 30%, rgba(255,255,255,0.08), transparent),
              linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;

  .player-header {
    position: absolute;
    top: 20px;
    left: 20px;
    z-index: 10;

    .back-button {
      background-color: rgba(255, 255, 255, 0.2);
      color: #fff;
      border: none;
      backdrop-filter: blur(10px);
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
      transition: all 0.3s ease;

      &:hover {
        background-color: rgba(255, 255, 255, 0.3);
        transform: scale(1.1);
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
      }

      &:active {
        transform: scale(0.95);
      }
    }
  }

  .player-page-content {
    max-width: 1400px;
    width: 100%;
    display: grid;
    grid-template-columns: 1fr 1.5fr;
    gap: 60px;
    align-items: start;

    .player-left {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 30px;

.song-cover-large {
        width: 100%;
        max-width: 400px;
        aspect-ratio: 1;
        border-radius: 20px;
        overflow: hidden;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        animation: rotate 20s linear infinite;
        animation-play-state: paused;
        &.playing { animation-play-state: running; }

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      }

      .song-info-large {
        text-align: center;

        .song-title {
          font-size: 32px;
          font-weight: 600;
          margin: 0 0 12px 0;
        }

        .song-artist {
          font-size: 20px;
          color: rgba(255, 255, 255, 0.9);
          margin: 0 0 8px 0;
        }

        .song-album {
          font-size: 16px;
          color: rgba(255, 255, 255, 0.7);
          margin: 0;
        }
      }
    }

    .player-right {
      .lyrics-wrapper {
        height: calc(100vh - 200px);
        min-height: 500px;
        background: rgba(255, 255, 255, 0.12);
        backdrop-filter: blur(10px);
        border-radius: 20px;
        padding: 20px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
      }
    }
  }

  .empty-player {
    text-align: center;
    color: rgba(255, 255, 255, 0.8);
  }
}

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 1024px) {
  .player-page {
    padding: 20px;

    .player-page-content {
      grid-template-columns: 1fr;
      gap: 40px;

      .player-left {
        .song-cover-large {
          max-width: 300px;
        }
      }

      .player-right {
        .lyrics-wrapper {
          height: 400px;
        }
      }
    }
  }
}

@media (max-width: 768px) {
  .player-page {
    padding: 15px;

    .player-page-content {
      .player-left {
        .song-cover-large {
          max-width: 250px;
        }

        .song-info-large {
          .song-title {
            font-size: 24px;
          }

          .song-artist {
            font-size: 16px;
          }
        }
      }

      .player-right {
        .lyrics-wrapper {
          height: 350px;
        }
      }
    }
  }
}
</style>


