export interface LrcWordToken {
  time: number
  text: string
}
export interface LrcLine {
  time: number
  text: string
  words: LrcWordToken[]
}

export function useLrcParser() {
  const parse = (lrc: string): LrcLine[] => {
    if (!lrc) return []
    const lines = lrc.split('\n')
    const result: LrcLine[] = []
    for (const raw of lines) {
      const timeMatch = raw.match(/\[(\d{2}):(\d{2})\.(\d{2})\]/)
      if (!timeMatch) continue
      const m = parseInt(timeMatch[1])
      const s = parseInt(timeMatch[2])
      const cs = parseInt(timeMatch[3])
      const lineTime = m * 60 + s + cs / 100
      const textPart = raw.replace(/\[\d{2}:\d{2}\.\d{2}\]/g, '').trim()
      const wordTokens: LrcWordToken[] = []
      const wordRegex = /<\d{2}:\d{2}\.\d{2}>([^<]+)/g
      let lastIndex = 0
      let match
      while ((match = wordRegex.exec(textPart)) !== null) {
        const timeStr = match[0].match(/<(\d{2}):(\d{2})\.(\d{2})>/)
        if (!timeStr) continue
        const wm = parseInt(timeStr[1])
        const ws = parseInt(timeStr[2])
        const wcs = parseInt(timeStr[3])
        const wt = wm * 60 + ws + wcs / 100
        const word = match[1]
        wordTokens.push({ time: wt, text: word })
        lastIndex = wordRegex.lastIndex
      }
      const pureText = wordTokens.length ? textPart.replace(/<\d{2}:\d{2}\.\d{2}>/g, '') : textPart
      result.push({ time: lineTime, text: pureText, words: wordTokens })
    }
    return result.sort((a, b) => a.time - b.time)
  }
  const activeIndices = (parsed: LrcLine[], currentTime: number) => {
    let lineIndex = -1
    for (let i = parsed.length - 1; i >= 0; i--) {
      if (currentTime >= parsed[i].time) { lineIndex = i; break }
    }
    let wordIndex = -1
    if (lineIndex >= 0 && parsed[lineIndex].words.length > 0) {
      const words = parsed[lineIndex].words
      for (let j = words.length - 1; j >= 0; j--) {
        if (currentTime >= words[j].time) { wordIndex = j; break }
      }
    }
    return { lineIndex, wordIndex }
  }
  return { parse, activeIndices }
}
