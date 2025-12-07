<template>
  <div class="song-list">
    <el-table
      :data="songs"
      stripe
      :row-class-name="getRowClassName"
      @row-click="handleRowClick"
      style="width: 100%"
    >
      <el-table-column type="index" label="#" width="60" align="center" />
      <el-table-column label="封面" width="80" align="center">
        <template #default="{ row }">
          <div class="song-cover">
            <img :src="row.coverUrl" :alt="row.title" />
            <div class="play-overlay">
              <el-icon :size="24" color="#fff">
                <VideoPlay />
              </el-icon>
            </div>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="title" label="歌曲" min-width="200">
        <template #default="{ row }">
          <div class="song-title">{{ row.title }}</div>
        </template>
      </el-table-column>
      <el-table-column prop="artist" label="歌手" min-width="150" />
      <el-table-column prop="album" label="专辑" min-width="150" />
      <el-table-column label="时长" width="100" align="center">
        <template #default="{ row }">
          {{ formatTime(row.duration) }}
        </template>
      </el-table-column>
      <el-table-column label="操作" width="120" align="center" fixed="right">
        <template #default="{ row }">
          <el-button
            type="primary"
            link
            size="small"
            @click.stop="handlePlay(row)"
          >
            播放
          </el-button>
          <el-button
            link
            size="small"
            @click.stop="handleAdd(row)"
          >
            添加
          </el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { usePlayerStore } from '@/stores/player'
import { VideoPlay } from '@element-plus/icons-vue'

const props = defineProps({
  songs: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['play', 'add'])

const playerStore = usePlayerStore()

const currentSong = computed(() => playerStore.currentSong)

const formatTime = (seconds) => {
  if (!seconds || isNaN(seconds)) return '00:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

const getRowClassName = ({ row }) => {
  if (currentSong.value && currentSong.value.id === row.id) {
    return 'current-song-row'
  }
  return ''
}

const handleRowClick = (row) => {
  handlePlay(row)
}

const handlePlay = (song) => {
  playerStore.playSong(song)
  emit('play', song)
}

const handleAdd = (song) => {
  playerStore.addToPlaylist(song)
  emit('add', song)
}
</script>

<style lang="scss" scoped>
.song-list {
  :deep(.el-table) {
    background-color: transparent;
    border-radius: 12px;
    overflow: hidden;

    .el-table__header {
      th {
        background: #f8f9fa;
        color: #333;
        border-bottom: 2px solid rgba(102, 126, 234, 0.3);
        font-weight: 600;
        padding: 16px 0;
      }
    }

    .el-table__body {
      tr {
        background-color: transparent;
        transition: all 0.3s ease;

        &:hover {
          background: #f5f5f5;
          transform: translateX(4px);
        }

        &.current-song-row {
          background: linear-gradient(90deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
          color: #333;
          box-shadow: inset 4px 0 0 #667eea;
          
          .song-title {
            color: #667eea;
            font-weight: 600;
          }
        }
      }

      td {
        border-bottom: 1px solid rgba(0, 0, 0, 0.05);
        color: #333;
        padding: 12px 0;
      }
    }
  }

  .song-cover {
    position: relative;
    width: 50px;
    height: 50px;
    border-radius: 8px;
    overflow: hidden;
    margin: 0 auto;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
    transition: all 0.3s ease;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.3s;
    }

    .play-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(135deg, rgba(102, 126, 234, 0.9) 0%, rgba(118, 75, 162, 0.9) 100%);
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity 0.3s;
      backdrop-filter: blur(2px);
    }

    &:hover {
      transform: scale(1.1);
      box-shadow: 0 4px 15px rgba(102, 126, 234, 0.5);
      
      img {
        transform: scale(1.1);
      }
      
      .play-overlay {
        opacity: 1;
      }
    }
  }

  .song-title {
    font-weight: 500;
    transition: color 0.2s;
  }
}
</style>


