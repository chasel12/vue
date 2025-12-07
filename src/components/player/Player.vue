<template>
  <div class="player-container">
    <audio
      ref="audioRef"
      @timeupdate="handleTimeUpdate"
      @loadedmetadata="handleLoadedMetadata"
      @ended="handleEnded"
      @error="handleError"
      :volume="volume"
    ></audio>

    <div class="player-content">
      <!-- 左侧：歌曲信息 -->
      <div class="player-info" @click="goToPlayerPage">
        <div class="song-cover" v-if="currentSong">
          <img :src="currentSong.coverUrl" :alt="currentSong.title" />
        </div>
        <div class="song-info" v-if="currentSong">
          <div class="song-title">{{ currentSong.title }}</div>
          <div class="song-artist">{{ currentSong.artist }}</div>
          <div class="eq-bars" :class="{ playing: playing }">
            <span></span><span></span><span></span><span></span><span></span>
          </div>
        </div>
        <div class="no-song" v-else>
          暂无播放
        </div>
      </div>

      <!-- 中间：播放控制 -->
      <div class="player-controls">
        <div class="control-buttons">
          <el-button
            :icon="getPlayModeIcon"
            circle
            size="small"
            @click="switchPlayMode"
            :title="getPlayModeText()"
          />
          <el-button
            :icon="ArrowLeft"
            circle
            size="small"
            @click="previous"
            :disabled="!hasPrevious"
          />
          <el-button
            type="primary"
            :icon="playing ? VideoPause : VideoPlay"
            circle
            size="large"
            @click="togglePlay"
            :disabled="!currentSong"
          />
          <el-button
            :icon="ArrowRight"
            circle
            size="small"
            @click="next"
            :disabled="!hasNext"
          />
          <el-button
            :icon="List"
            circle
            size="small"
            @click="togglePlaylist"
            :title="`播放列表 (${playlist.length})`"
          />
        </div>
        <div class="progress-section">
          <span class="time-text">{{ formatTime(currentTime) }}</span>
          <ProgressBar
            :current-time="currentTime"
            :duration="duration"
            @update:current-time="setCurrentTime"
          />
          <span class="time-text">{{ formatTime(duration) }}</span>
        </div>
      </div>

      <!-- 右侧：音量控制 -->
      <div class="player-volume">
        <el-button
          circle
          size="small"
          @click="toggleMute"
          :title="volume > 0 ? '静音' : '取消静音'"
        >
          {{ volume > 0 ? '🔊' : '🔇' }}
        </el-button>
        <el-slider
          v-model="volume"
          :min="0"
          :max="1"
          :step="0.01"
          :show-tooltip="false"
          @change="setVolume"
          style="width: 100px;"
        />
      </div>
    </div>

    <!-- 播放列表抽屉 -->
    <el-drawer
      v-model="showPlaylist"
      title="播放列表"
      direction="rtl"
      size="400px"
    >
      <div class="playlist-content">
        <div class="playlist-header">
          <span>共 {{ playlist.length }} 首</span>
          <el-button
            type="danger"
            size="small"
            @click="clearPlaylist"
            :disabled="playlist.length === 0"
          >
            清空列表
          </el-button>
        </div>
        <div class="playlist-songs">
          <div
            v-for="(song, index) in playlist"
            :key="song.id"
            class="playlist-song-item"
            :class="{ active: currentSong && currentSong.id === song.id }"
            @click="playSong(song)"
          >
            <div class="song-index">{{ index + 1 }}</div>
            <div class="song-details">
              <div class="song-name">{{ song.title }}</div>
              <div class="song-meta">{{ song.artist }} - {{ song.album }}</div>
            </div>
            <div class="song-duration">{{ formatTime(song.duration) }}</div>
            <el-button
              :icon="Delete"
              circle
              size="small"
              text
              @click.stop="removeFromPlaylist(song.id)"
            />
          </div>
          <div v-if="playlist.length === 0" class="playlist-empty">
            播放列表为空
          </div>
        </div>
      </div>
    </el-drawer>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { usePlayerStore } from '@/stores/player'
import {
  VideoPlay,
  VideoPause,
  ArrowLeft,
  ArrowRight,
  List,
  Delete,
  Sort,
  Refresh
} from '@element-plus/icons-vue'
import ProgressBar from './ProgressBar.vue'

const router = useRouter()
const playerStore = usePlayerStore()

const audioRef = ref(null)

// 从store获取状态
const currentSong = computed(() => playerStore.currentSong)
const playlist = computed(() => playerStore.playlist)
const playing = computed(() => playerStore.playing)
const currentTime = computed(() => playerStore.currentTime)
const duration = computed(() => playerStore.duration)
const volume = computed(() => playerStore.volume)
const playMode = computed(() => playerStore.playMode)
const showPlaylist = computed({
  get: () => playerStore.showPlaylist,
  set: (val) => { playerStore.showPlaylist = val }
})
const hasNext = computed(() => playerStore.hasNext)
const hasPrevious = computed(() => playerStore.hasPrevious)

// 设置audio引用
onMounted(() => {
  playerStore.setAudioRef(audioRef.value)
  if (audioRef.value) {
    audioRef.value.volume = playerStore.volume
  }
  const handleKeydown = (e) => {
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : ''
    if (tag === 'input' || tag === 'textarea') return
    switch (e.key) {
      case ' ': // 空格
        e.preventDefault()
        togglePlay()
        break
      case 'ArrowRight':
        setCurrentTime(Math.min(currentTime.value + 5, duration.value))
        break
      case 'ArrowLeft':
        setCurrentTime(Math.max(currentTime.value - 5, 0))
        break
      case 'ArrowUp':
        setVolume(Math.min(volume.value + 0.05, 1))
        break
      case 'ArrowDown':
        setVolume(Math.max(volume.value - 0.05, 0))
        break
      case 'm':
      case 'M':
        toggleMute()
        break
      case 'l':
      case 'L':
        switchPlayMode()
        break
      case 'n':
      case 'N':
        next()
        break
      case 'p':
      case 'P':
        previous()
        break
      default:
        break
    }
  }
  window.addEventListener('keydown', handleKeydown)
  onUnmounted(() => {
    window.removeEventListener('keydown', handleKeydown)
  })
})

// 监听播放状态
watch(playing, (newVal) => {
  if (!audioRef.value || !currentSong.value) return
  
  if (newVal) {
    // 确保音频已加载
    if (audioRef.value.readyState >= 2) {
      audioRef.value.play().catch(err => {
        console.error('播放失败:', err)
        playerStore.pause()
      })
    } else {
      // 如果还没加载完成，等待 canplay 事件
      const handleCanPlay = () => {
        if (playing.value && currentSong.value) {
          audioRef.value.play().catch(err => {
            console.error('播放失败:', err)
            playerStore.pause()
          })
        }
        audioRef.value.removeEventListener('canplay', handleCanPlay)
      }
      audioRef.value.addEventListener('canplay', handleCanPlay)
    }
  } else {
    audioRef.value.pause()
  }
})

// 监听当前歌曲变化
watch(currentSong, (newSong, oldSong) => {
  if (!audioRef.value || !newSong) return
  
  // 如果歌曲没有变化，不重新加载
  if (oldSong && oldSong.id === newSong.id && audioRef.value.src) {
    return
  }
  
  // 先暂停当前播放，避免冲突
  audioRef.value.pause()
  
  // 设置新的音频源
  audioRef.value.src = newSong.audioUrl
  audioRef.value.load()
  
  // 等待音频可以播放后再播放
  const handleCanPlay = () => {
    if (playing.value && currentSong.value && currentSong.value.id === newSong.id) {
      audioRef.value.play().catch(err => {
        console.error('播放失败:', err)
        playerStore.pause()
      })
    }
    audioRef.value.removeEventListener('canplay', handleCanPlay)
  }
  
  audioRef.value.addEventListener('canplay', handleCanPlay)
  
  // 如果音频已经可以播放，直接播放
  if (audioRef.value.readyState >= 3) {
    if (playing.value) {
      audioRef.value.play().catch(err => {
        console.error('播放失败:', err)
        playerStore.pause()
      })
    }
  }
}, { immediate: true })

// 监听音量变化
watch(volume, (newVol) => {
  if (audioRef.value) {
    audioRef.value.volume = newVol
  }
})

// 方法
const togglePlay = () => {
  playerStore.togglePlay()
}

const next = () => {
  playerStore.next()
}

const previous = () => {
  playerStore.previous()
}

const setCurrentTime = (time) => {
  playerStore.setCurrentTime(time)
}

const setVolume = (vol) => {
  playerStore.setVolume(vol)
}

const toggleMute = () => {
  playerStore.toggleMute()
}

const switchPlayMode = () => {
  playerStore.switchPlayMode()
}

const togglePlaylist = () => {
  playerStore.togglePlaylist()
}

const playSong = (song) => {
  playerStore.playSong(song)
}

const removeFromPlaylist = (songId) => {
  playerStore.removeFromPlaylist(songId)
}

const clearPlaylist = () => {
  playerStore.clearPlaylist()
}

const goToPlayerPage = () => {
  if (currentSong.value) {
    router.push('/player')
  }
}

const formatTime = (seconds) => {
  if (!seconds || isNaN(seconds)) return '00:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

const getPlayModeIcon = computed(() => {
  const icons = {
    order: Sort,
    loop: Refresh,
    random: Sort,
    single: Refresh
  }
  return icons[playMode.value] || Sort
})

const getPlayModeText = () => {
  const texts = {
    order: '顺序播放',
    loop: '列表循环',
    random: '随机播放',
    single: '单曲循环'
  }
  return texts[playMode.value] || '顺序播放'
}

const handleTimeUpdate = (e) => {
  playerStore.updateCurrentTime(e.target.currentTime)
}

const handleLoadedMetadata = (e) => {
  playerStore.setDuration(e.target.duration)
  if (playerStore.currentTime > 0) {
    try {
      e.target.currentTime = playerStore.currentTime
    } catch {}
  }
}

const handleEnded = () => {
  playerStore.next()
}

const handleError = (e) => {
  console.error('音频加载错误:', e)
  playerStore.pause()
}
</script>

<style lang="scss" scoped>
.player-container {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 80px;
  background: #000000;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 -4px 30px rgba(0, 0, 0, 0.3);
  z-index: 1000;
  padding: 0 20px;

  .player-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 100%;
    max-width: 1400px;
    margin: 0 auto;
    gap: 20px;

    .player-info {
      flex: 0 0 200px;
      display: flex;
      align-items: center;
      gap: 12px;
      cursor: pointer;
      transition: opacity 0.2s;

      &:hover {
        opacity: 0.8;
      }

      .song-cover {
        width: 56px;
        height: 56px;
        border-radius: 8px;
        overflow: hidden;
        flex-shrink: 0;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
        transition: transform 0.3s ease;

        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        
        &:hover {
          transform: scale(1.05);
        }
      }

        .song-info {
          flex: 1;
          min-width: 0;

        .song-title {
          font-size: 15px;
          font-weight: 600;
          color: #ffffff;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          margin-bottom: 4px;
        }

          .song-artist {
            font-size: 13px;
            color: rgba(255, 255, 255, 0.8);
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
          }

          .eq-bars {
            display: inline-flex;
            align-items: flex-end;
            gap: 2px;
            height: 14px;
            margin-top: 6px;
            opacity: 0.8;
            &.playing span { animation-play-state: running; }
            span {
              width: 3px;
              background: linear-gradient(180deg, #667eea, #764ba2);
              border-radius: 2px;
              animation: eq-bounce 1s ease-in-out infinite;
              animation-play-state: paused;
            }
            span:nth-child(1) { height: 6px; animation-delay: 0s; }
            span:nth-child(2) { height: 10px; animation-delay: 0.1s; }
            span:nth-child(3) { height: 14px; animation-delay: 0.2s; }
            span:nth-child(4) { height: 10px; animation-delay: 0.3s; }
            span:nth-child(5) { height: 6px; animation-delay: 0.4s; }
          }
        }

      .no-song {
        color: rgba(255, 255, 255, 0.5);
        font-size: 14px;
      }
    }

    .player-controls {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;

      .control-buttons {
        display: flex;
        align-items: center;
        gap: 10px;
        
        .el-button {
          color: #ffffff;
          
          &.is-circle {
            background-color: rgba(255, 255, 255, 0.1);
            
            &:hover {
              background-color: rgba(255, 255, 255, 0.2);
            }
          }
        }
        
        .el-button--large {
          width: 48px;
          height: 48px;
          box-shadow: 0 4px 20px rgba(102, 126, 234, 0.5);
          
          &:hover {
            box-shadow: 0 6px 25px rgba(102, 126, 234, 0.7);
          }
        }
      }

      .progress-section {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
        max-width: 600px;

        .time-text {
          font-size: 13px;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.9);
          min-width: 45px;
          text-align: center;
        }
      }
    }

    .player-volume {
      flex: 0 0 150px;
      display: flex;
      align-items: center;
      gap: 12px;
    }
  }
}

@keyframes eq-bounce {
  0%, 100% { transform: scaleY(0.8); }
  50% { transform: scaleY(1.2); }
}

.playlist-content {
  .playlist-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px 0;
    border-bottom: 2px solid rgba(0, 0, 0, 0.1);
    margin-bottom: 20px;
  }

  .playlist-songs {
    .playlist-song-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px;
      border-radius: 10px;
      cursor: pointer;
      transition: all 0.3s ease;
      margin-bottom: 4px;
      color: #333;

      &:hover {
        background: #f5f5f5;
        transform: translateX(4px);
      }

      &.active {
        background: linear-gradient(90deg, rgba(102, 126, 234, 0.15) 0%, rgba(118, 75, 162, 0.15) 100%);
        color: #333;
        box-shadow: 0 2px 10px rgba(102, 126, 234, 0.2);
        
        .song-name {
          font-weight: 600;
          color: #667eea;
        }
      }

      .song-index {
        width: 24px;
        text-align: center;
        font-size: 14px;
        color: #999;
      }

      .song-details {
        flex: 1;
        min-width: 0;

        .song-name {
          font-size: 14px;
          margin-bottom: 4px;
          color: #333;
        }

        .song-meta {
          font-size: 12px;
          color: #999;
        }
      }

      .song-duration {
        font-size: 12px;
        color: #999;
        min-width: 50px;
        text-align: right;
      }
    }

    .playlist-empty {
      text-align: center;
      padding: 40px 0;
      color: #999;
    }
  }
}

@media (max-width: 768px) {
  .player-container {
    .player-content {
      .player-info {
        flex: 0 0 120px;

        .song-info {
          display: none;
        }
      }

      .player-volume {
        display: none;
      }
    }
  }
}
</style>
