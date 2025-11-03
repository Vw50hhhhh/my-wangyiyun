export interface ILyric {
  time: number
  text: string
}

const timeRegExp = /\[(\d{2}):(\d{2})\.(\d{2,3})\](.*)/
// 歌词解析·
export function parseLyric(lyricString: string) {
  const lyrics: ILyric[] = []
  const lines: string[] = lyricString.split('\n')
  for (const line of lines) {
    // console.log(`单行歌词: ${line}`)
    const result = timeRegExp.exec(line)
    // console.log(result)
    if (!result) continue
    // 获取每一组数据
    const time1 = result[1] // 分钟
    const time2 = result[2] // 秒
    const time3 = result[3] // 毫秒
    const text = result[4] // 歌词文本
    // console.log(time1, time2, time3, text)
    // 将时间转化为毫秒
    const time =
      parseInt(time1) * 60 * 1000 + parseInt(time2) * 1000 + parseInt(time3)
    lyrics.push({ time, text })
  }
  return lyrics
}
