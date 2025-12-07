import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const usePlayerStore = defineStore('player', () => {
  // 状态
  const currentSong = ref(null)
  const playlist = ref([])
  const playing = ref(false)
  const currentTime = ref(0)
  const duration = ref(0)
  const volume = ref(0.7)
  const playMode = ref('order')
  const audioRef = ref(null)
  const showPlaylist = ref(false)

  // 计算属性
  const currentIndex = computed(() => {
    if (!currentSong.value || playlist.value.length === 0) return -1
    return playlist.value.findIndex(song => song.id === currentSong.value.id)
  })

  const hasNext = computed(() => {
    if (playlist.value.length === 0) return false
    if (playMode.value === 'loop') return true
    return currentIndex.value < playlist.value.length - 1
  })

  const hasPrevious = computed(() => {
    if (playlist.value.length === 0) return false
    if (playMode.value === 'loop') return true
    return currentIndex.value > 0
  })

  // Actions
  function saveState() {
    try {
      const data = {
        currentSong: currentSong.value,
        playlist: playlist.value,
        playing: playing.value,
        currentTime: currentTime.value,
        volume: volume.value,
        playMode: playMode.value
      }
      localStorage.setItem('playerState', JSON.stringify(data))
    } catch (e) {
      console.error('保存播放状态失败', e)
    }
  }

  // 初始化加载本地状态
  ;(() => {
    try {
      const raw = localStorage.getItem('playerState')
      if (raw) {
        const data = JSON.parse(raw)
        playlist.value = Array.isArray(data.playlist) ? data.playlist : []
        currentSong.value = data.currentSong || null
        currentTime.value = typeof data.currentTime === 'number' ? data.currentTime : 0
        volume.value = typeof data.volume === 'number' ? Math.max(0, Math.min(1, data.volume)) : 0.7
        playMode.value = ['order','loop','random'].includes(data.playMode) ? data.playMode : 'order'
        playing.value = false
      }
    } catch (e) {
      console.error('加载播放状态失败', e)
    }
  })()
  function setAudioRef(ref) {
    audioRef.value = ref
    if (audioRef.value) {
      audioRef.value.volume = volume.value
    }
  }
//播放
  function playSong(song) {
    if (!song) return
    
    // 如果歌曲不在播放列表中，添加到列表
    const exists = playlist.value.find(s => s.id === song.id)
    if (!exists) {
      playlist.value.push(song)
    }
    
    // 只更新当前歌曲，不直接播放
    // 播放逻辑由 Player.vue 中的 watch(currentSong) 统一处理
    currentSong.value = song
    playing.value = true
    saveState()
  }

  function pause() {
    playing.value = false
    if (audioRef.value) {
      audioRef.value.pause()
    }
    saveState()
  }

  function resume() {
    playing.value = true
    if (audioRef.value) {
      audioRef.value.play().catch(err => {
        console.error('播放失败:', err)
      })
    }
    saveState()
  }

  function togglePlay() {
    if (playing.value) {
      pause()
    } else {
      resume()
    }
  }

  function next() {
    if (playlist.value.length === 0) return
    
    let nextIndex
    if (playMode.value === 'random') {
      nextIndex = Math.floor(Math.random() * playlist.value.length)
    } else if (playMode.value === 'loop') {
      nextIndex = (currentIndex.value + 1) % playlist.value.length
    } else if (playMode.value === 'single') {
      nextIndex = currentIndex.value
    } else {
      nextIndex = currentIndex.value + 1
      if (nextIndex >= playlist.value.length) {
        nextIndex = 0
      }
    }
    
    playSong(playlist.value[nextIndex])
  }

  function previous() {
    if (playlist.value.length === 0) return
    
    let prevIndex
    if (playMode.value === 'random') {
      prevIndex = Math.floor(Math.random() * playlist.value.length)
    } else if (playMode.value === 'loop') {
      prevIndex = (currentIndex.value - 1 + playlist.value.length) % playlist.value.length
    } else if (playMode.value === 'single') {
      prevIndex = currentIndex.value
    } else {
      prevIndex = currentIndex.value - 1
      if (prevIndex < 0) {
        prevIndex = playlist.value.length - 1
      }
    }
    
    playSong(playlist.value[prevIndex])
  }
//时间音量
  function setCurrentTime(time) {
    currentTime.value = time
    if (audioRef.value) {
      audioRef.value.currentTime = time
    }
    saveState()
  }

  function setDuration(time) {
    duration.value = time
  }

  function setVolume(vol) {
    volume.value = Math.max(0, Math.min(1, vol))
    if (audioRef.value) {
      audioRef.value.volume = volume.value
    }
    saveState()
  }

  function toggleMute() {
    if (volume.value > 0) {
      setVolume(0)
    } else {
      setVolume(0.7)
    }
    saveState()
  }

  function switchPlayMode() {
    const modes = ['order', 'loop', 'random', 'single']
    const currentModeIndex = modes.indexOf(playMode.value)
    playMode.value = modes[(currentModeIndex + 1) % modes.length]
    saveState()
  }
//播放列表
  function addToPlaylist(song) {
    const exists = playlist.value.find(s => s.id === song.id)
    if (!exists) {
      playlist.value.push(song)
      saveState()
    }
  }

  function removeFromPlaylist(songId) {
    const index = playlist.value.findIndex(s => s.id === songId)
    if (index > -1) {
      playlist.value.splice(index, 1)
      
      // 如果删除的是当前播放的歌曲，播放下一首
      if (currentSong.value && currentSong.value.id === songId) {
        if (playlist.value.length > 0) {
          const nextIndex = index < playlist.value.length ? index : 0
          playSong(playlist.value[nextIndex])
        } else {
          currentSong.value = null
          playing.value = false
        }
      }
      saveState()
    }
  }

  function clearPlaylist() {
    playlist.value = []
    currentSong.value = null
    playing.value = false
    currentTime.value = 0
    duration.value = 0
    saveState()
  }

  function togglePlaylist() {
    showPlaylist.value = !showPlaylist.value
  }

  function updateCurrentTime(time) {
    currentTime.value = time
  }

  return {
    // 状态
    currentSong,
    playlist,
    playing,
    currentTime,
    duration,
    volume,
    playMode,
    audioRef,
    showPlaylist,
    // 计算属性
    currentIndex,
    hasNext,
    hasPrevious,
    // 方法
    setAudioRef,
    playSong,
    pause,
    resume,
    togglePlay,
    next,
    previous,
    setCurrentTime,
    setDuration,
    setVolume,
    toggleMute,
    switchPlayMode,
    addToPlaylist,
    removeFromPlaylist,
    clearPlaylist,
    togglePlaylist,
    updateCurrentTime
  }
})


