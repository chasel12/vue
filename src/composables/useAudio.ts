import { ref, onMounted, onUnmounted } from 'vue'
import type { Song, PlayMode } from '@/types/music'

export function useAudio() {
  const audio = ref<HTMLAudioElement | null>(null)
  const currentTime = ref(0)
  const duration = ref(0)
  const volume = ref(0.7)
  const playing = ref(false)
  const currentSong = ref<Song | null>(null)
  const playMode = ref<PlayMode>('order')

  const setAudio = (el: HTMLAudioElement | null) => {
    audio.value = el
    if (audio.value) audio.value.volume = volume.value
  }

  const load = (song: Song) => {
    currentSong.value = song
    if (!audio.value) return
    audio.value.src = song.audioUrl
    audio.value.load()
  }

  const play = async () => {
    if (!audio.value) return
    try {
      await audio.value.play()
      playing.value = true
    } catch {
      playing.value = false
    }
  }

  const pause = () => {
    playing.value = false
    audio.value?.pause()
  }

  const setTime = (t: number) => {
    currentTime.value = t
    if (audio.value) audio.value.currentTime = t
  }

  const setVol = (v: number) => {
    volume.value = Math.max(0, Math.min(1, v))
    if (audio.value) audio.value.volume = volume.value
  }

  const onTimeUpdate = (e: Event) => {
    const target = e.target as HTMLAudioElement
    currentTime.value = target.currentTime
  }
  const onLoaded = (e: Event) => {
    const target = e.target as HTMLAudioElement
    duration.value = target.duration
  }

  onMounted(() => {
    if (!audio.value) return
    audio.value.addEventListener('timeupdate', onTimeUpdate)
    audio.value.addEventListener('loadedmetadata', onLoaded)
  })

  onUnmounted(() => {
    if (!audio.value) return
    audio.value.removeEventListener('timeupdate', onTimeUpdate)
    audio.value.removeEventListener('loadedmetadata', onLoaded)
  })

  return { audio, currentTime, duration, volume, playing, currentSong, playMode, setAudio, load, play, pause, setTime, setVol }
}
