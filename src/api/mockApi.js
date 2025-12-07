import { songList, playlists } from '@/mock/data.js'

// 模拟网络延迟
const delay = (ms = 300) => new Promise(resolve => setTimeout(resolve, ms))

// 获取所有歌曲列表
export async function getSongList() {
  await delay()
  return {
    code: 200,
    data: songList,
    message: '获取成功'
  }
}

// 获取所有歌单
export async function getPlaylists() {
  await delay()
  return {
    code: 200,
    data: playlists,
    message: '获取成功'
  }
}

// 根据ID获取歌单详情
export async function getPlaylistDetail(id) {
  await delay()
  const playlist = playlists.find(p => p.id === Number(id))
  if (!playlist) {
    return {
      code: 404,
      data: null,
      message: '歌单不存在'
    }
  }
  
  // 根据songIds获取对应的歌曲详情
  const songs = playlist.songIds.map(songId => 
    songList.find(song => song.id === songId)
  ).filter(Boolean)
  
  return {
    code: 200,
    data: {
      ...playlist,
      songs
    },
    message: '获取成功'
  }
}

// 根据ID获取歌曲详情
export async function getSongDetail(id) {
  await delay()
  const song = songList.find(s => s.id === Number(id))
  if (!song) {
    return {
      code: 404,
      data: null,
      message: '歌曲不存在'
    }
  }
  
  return {
    code: 200,
    data: song,
    message: '获取成功'
  }
}

// 搜索歌曲
export async function searchSongs(keyword) {
  await delay()
  const results = songList.filter(song => 
    song.title.includes(keyword) || 
    song.artist.includes(keyword) ||
    song.album.includes(keyword)
  )
  
  return {
    code: 200,
    data: results,
    message: '搜索成功'
  }
}

export async function getNewSongs() {
  await delay()
  return { code: 200, data: songList.slice(-6), message: '获取成功' }
}

export async function getRankings() {
  await delay()
  const charts = [
    { id: 'hot', name: '热歌榜', songs: songList.slice(0, 10) },
    { id: 'new', name: '新歌榜', songs: songList.slice(-10) },
    { id: 'origin', name: '原创榜', songs: songList.slice(2, 12) }
  ]
  return { code: 200, data: charts, message: '获取成功' }
}

export async function getHotSearch() {
  await delay()
  const data = [
    { keyword: '周杰伦', score: 999 },
    { keyword: '青花瓷', score: 880 },
    { keyword: '夜曲', score: 860 }
  ]
  return { code: 200, data, message: '获取成功' }
}

export async function getSearchSuggestions(keyword) {
  await delay()
  const base = ['周杰伦', '青花瓷', '夜曲', '稻香']
  const data = base.filter(k => k.includes(keyword)).map(k => ({ keyword: k }))
  return { code: 200, data, message: '获取成功' }
}

export async function getUserProfileData() {
  await delay()
  const recent = songList.slice(0, 5)
  const liked = songList.slice(1, 6)
  const history = songList.slice(0, 10)
  const favPlaylists = playlists
  return { code: 200, data: {
    recentPlays: recent,
    likedSongs: liked,
    playHistory: history,
    favoritePlaylists: favPlaylists
  }, message: '获取成功' }
}


