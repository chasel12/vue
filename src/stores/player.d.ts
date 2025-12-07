import type { Ref, ComputedRef } from 'vue'
import type { Song, PlayMode } from '@/types/music'

declare module '@/stores/player' {
  export function usePlayerStore(): {
    currentSong: Ref<Song | null>
    playlist: Ref<Song[]>
    playing: Ref<boolean>
    currentTime: Ref<number>
    duration: Ref<number>
    volume: Ref<number>
    playMode: Ref<PlayMode | 'single'>
    audioRef: Ref<HTMLAudioElement | null>
    showPlaylist: Ref<boolean>

    currentIndex: ComputedRef<number>
    hasNext: ComputedRef<boolean>
    hasPrevious: ComputedRef<boolean>

    setAudioRef(ref: HTMLAudioElement | null): void
    playSong(song: Song): void
    pause(): void
    resume(): void
    togglePlay(): void
    next(): void
    previous(): void
    setCurrentTime(time: number): void
    setDuration(time: number): void
    setVolume(vol: number): void
    toggleMute(): void
    switchPlayMode(): void
    addToPlaylist(song: Song): void
    removeFromPlaylist(songId: number): void
    clearPlaylist(): void
    togglePlaylist(): void
    updateCurrentTime(time: number): void
  }
}
