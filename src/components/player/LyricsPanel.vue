<template>
  <div class="lyrics-panel">
    <div class="lyrics-container" ref="lyricsContainerRef">
      <div 
        v-for="(line, index) in parsedLyrics" 
        :key="index"
        class="lyrics-line"
        :class="{ active: index === currentLineIndex }"
        :ref="el => { if (el) lineRefs[index] = el }"
      >
        {{ line.text }}
      </div>
      <div v-if="parsedLyrics.length === 0" class="lyrics-empty">
        暂无歌词
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick } from 'vue'

const props = defineProps({
  lyrics: {
    type: String,
    default: ''
  },
  currentTime: {
    type: Number,
    default: 0
  }
})

const lyricsContainerRef = ref(null)
const lineRefs = ref([])

// 解析LRC格式歌词
const parsedLyrics = computed(() => {
  if (!props.lyrics) return []
  
  const lines = props.lyrics.split('\n')
  const result = []
  
  for (const line of lines) {
    const timeMatch = line.match(/\[(\d{2}):(\d{2})\.(\d{2})\]/)
    if (timeMatch) {
      const minutes = parseInt(timeMatch[1])
      const seconds = parseInt(timeMatch[2])
      const centiseconds = parseInt(timeMatch[3])
      const time = minutes * 60 + seconds + centiseconds / 100
      const text = line.replace(/\[\d{2}:\d{2}\.\d{2}\]/g, '').trim()
      
      if (text) {
        result.push({ time, text })
      }
    }
  }
  
  return result.sort((a, b) => a.time - b.time)
})

// 当前高亮的歌词行索引
const currentLineIndex = computed(() => {
  if (parsedLyrics.value.length === 0) return -1
  
  for (let i = parsedLyrics.value.length - 1; i >= 0; i--) {
    if (props.currentTime >= parsedLyrics.value[i].time) {
      return i
    }
  }
  
  return -1
})

// 监听当前行变化，自动滚动
watch(currentLineIndex, async (newIndex) => {
  if (newIndex >= 0 && lineRefs.value[newIndex] && lyricsContainerRef.value) {
    await nextTick()
    const activeLine = lineRefs.value[newIndex]
    const container = lyricsContainerRef.value
    const containerHeight = container.clientHeight
    const lineTop = activeLine.offsetTop
    const lineHeight = activeLine.clientHeight
    
    // 滚动到当前行，使其居中显示
    container.scrollTo({
      top: lineTop - containerHeight / 2 + lineHeight / 2,
      behavior: 'smooth'
    })
  }
})
</script>

<style lang="scss" scoped>
.lyrics-panel {
  width: 100%;
  height: 100%;
  overflow: hidden;

  .lyrics-container {
    width: 100%;
    height: 100%;
    overflow-y: auto;
    padding: 20px;
    text-align: center;
    scroll-behavior: smooth;

    &::-webkit-scrollbar {
      width: 6px;
    }

    &::-webkit-scrollbar-track {
      background: transparent;
    }

    &::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.4);
      border-radius: 3px;
      
      &:hover {
        background: rgba(255, 255, 255, 0.6);
      }
    }

    .lyrics-line {
      padding: 14px 0;
      font-size: 17px;
      line-height: 2;
      color: rgba(255, 255, 255, 0.7);
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      cursor: default;

      &.active {
        color: #ffffff;
        font-size: 22px;
        font-weight: 600;
        transform: scale(1.08);
        text-shadow: 0 2px 10px rgba(255, 255, 255, 0.3);
        position: relative;
        
        &::before {
          content: '';
          position: absolute;
          left: -20px;
          top: 50%;
          transform: translateY(-50%);
          width: 4px;
          height: 60%;
          background: linear-gradient(180deg, #667eea 0%, #764ba2 100%);
          border-radius: 2px;
          box-shadow: 0 0 10px rgba(102, 126, 234, 0.6);
        }
      }
    }

    .lyrics-empty {
      padding: 60px 0;
      color: rgba(255, 255, 255, 0.6);
      font-size: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      height: 100%;
    }
  }
}
</style>


