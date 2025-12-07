export type PlayMode = 'order' | 'loop' | 'random' | 'single'
export interface Song {
  id: number
  title: string
  artist: string
  album: string
  coverUrl: string
  audioUrl: string
  duration: number
  lyrics: string
}
export interface Playlist {
  id: number
  name: string
  cover: string
  description: string
  songIds: number[]
  songs?: Song[]
}
export interface SearchSuggestion {
  keyword: string
}
export interface HotSearchItem {
  keyword: string
  score: number
}
export interface UserProfileData {
  recentPlays: Song[]
  likedSongs: Song[]
  playHistory: Song[]
  favoritePlaylists: Playlist[]
}
