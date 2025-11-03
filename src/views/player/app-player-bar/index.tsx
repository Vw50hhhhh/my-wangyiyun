import React, { memo, useEffect, useRef, useState } from 'react'
import type { FC, ReactNode } from 'react'
import { BarControl, BarOperator, BarPlayInfo, PlayerBarWrapper } from './style'
import { Slider, message } from 'antd'
import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/store'
import { shallowEqual } from 'react-redux'
import { getPlayerUrl } from '@/utils/handle-player'
import { formatTime, getImageSize } from '@/utils/format'
import { ILyric } from '@/utils/parse-lyric'
import { changeLyricIndexAction, changeMusicAction } from '../store/player'
import { changePlayModeAction } from '../store/player'

interface IProps {
  children?: ReactNode
}

const AppPlayerBar: FC<IProps> = () => {
  // 组件内部定义数据
  const [isPlaying, setIsPlaying] = useState(false)
  // 进度条
  const [progress, setProgress] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  // 记录一首歌总时间
  const [duration, setDuration] = useState(0)
  const audioRef = useRef<HTMLAudioElement>(null)
  //使用了 React-Redux 的 useAppSelector Hook 来从 Redux store 中提取数据
  const { currentSong, lyrics, lyricIndex, playMode } = useAppSelector(
    (state) => ({
      currentSong: state.player.currentSong as any,
      lyrics: state.player.lyrics as ILyric[],
      lyricIndex: state.player.lyricIndex,
      playMode: state.player.playMode
    }),
    shallowEqual
  )
  const dispatch = useAppDispatch()
  // 组件内部事件处理
  useEffect(() => {
    // 1. 设置 <audio> 标签的播放源
    audioRef.current!.src = getPlayerUrl(currentSong.id)
    // 2. 让播放器尝试自动播放
    audioRef.current
      ?.play()
      .then(() => {
        console.log('播放歌曲成功')
        setIsPlaying(true)
      })
      .catch((err) => {
        console.log('播放歌曲失败', err)
        setIsPlaying(false)
      })
    // 获取音乐的总时长，毫秒
    setDuration(currentSong.dt)
  }, [currentSong])
  // 处理进度条变化
  function handleSliderChanged(value: number) {
    console.log(value)
    //1、获取点击位置的时间 单位为毫秒
    const currentTime = (value / 100) * duration
    // 2、设置音频播放时间
    audioRef.current!.currentTime = currentTime / 1000
    // 3、更新当前播放时间,和进度条
    setCurrentTime(currentTime)
    setProgress(value)
  }
  // 音乐播放进度处理
  function handleTimeUpdate() {
    // 获取当前播放时间，单位为秒 ,转化为毫秒
    const currentTime = (audioRef.current?.currentTime ?? 0) * 1000

    // 计算当前歌曲播放进度
    const progress = (currentTime! / duration) * 100
    setProgress(progress)
    setCurrentTime(currentTime || 0)

    // 根据当前时间匹配对应歌词
    let index = lyrics.length - 1
    for (let i = 0; i < lyrics.length; i++) {
      const lyric = lyrics[i]
      if (lyric.time > currentTime) {
        index = i - 1
        break
      }
    }

    // 匹配上对应的歌词，进行相应的处理，在时间范围内可能会导致一直获取相同的歌词，一直进行渲染，不行，直接返回
    if (lyricIndex === index || index === -1) return
    //这里需要将歌词的索引存储到redux中,以便其他组件使用，index不同，说明不是同一歌词，记录下来
    dispatch(changeLyricIndexAction(index))
    console.log(lyrics[index]?.text)
    //使用ant design的message组件来显示歌词
    message.open({
      content: lyrics[index].text,
      duration: 10,
      key: 'lyric', // 添加固定的key防止重复
      onClose: () => {
        console.log('Message closed')
      }
    })
  }
  // 播放结束后
  function handleTimeEnded() {
    if (playMode === 2) {
      // 如果是单曲循环
      audioRef.current!.currentTime = 0
      audioRef.current?.play()
    } else {
      handleChangeMusic(true)
    }
  }
  /** 播放功能的交互 */
  function handlePlayBtnClick() {
    // 如果正在播放，则暂停，否则播放
    isPlaying
      ? audioRef.current?.pause()
      : audioRef.current?.play().catch(() => setIsPlaying(false))

    setIsPlaying(!isPlaying)
  }
  // 切换歌曲
  function handleChangeMusic(isNext = true) {
    dispatch(changeMusicAction(isNext))
  }
  // 切换播放模式
  function handleChangePlayMode() {
    const newMode = (playMode + 1) % 3
    dispatch(changePlayModeAction(newMode))
  }
  return (
    <PlayerBarWrapper className="sprite_playbar">
      <div className="content wrap-v2">
        <BarControl isPlaying={isPlaying}>
          <div
            className="btn sprite_playbar prev"
            onClick={() => handleChangeMusic(false)}
          ></div>
          <div
            className="btn sprite_playbar play"
            onClick={handlePlayBtnClick}
          ></div>
          <div
            className="btn sprite_playbar next"
            onClick={() => handleChangeMusic(true)}
          ></div>
        </BarControl>
        <BarPlayInfo>
          <Link to="/player">
            <img
              className="image"
              src={getImageSize(currentSong?.al?.picUrl, 50)}
              alt=""
            />
          </Link>
          <div className="info">
            <div className="song">
              <span className="song-name">
                {currentSong?.name || '未知歌曲'}
              </span>
              <span className="singer-name">
                {currentSong?.ar?.[0]?.name || '未知歌手'}
              </span>
            </div>
            {/* 进度 */}
            <div className="progress">
              {/* slider组件  step设置步长变化速度*/}
              <Slider
                step={0.5}
                value={progress}
                tooltip={{ formatter: null }}
                onChange={handleSliderChanged}
              />
              <div className="time">
                <span className="current">{formatTime(currentTime)}</span>
                <span className="divider">/</span>
                <span className="duration">{formatTime(duration)}</span>
              </div>
            </div>
          </div>
        </BarPlayInfo>
        <BarOperator playMode={playMode}>
          <div className="left">
            <button className="btn pip"></button>
            <button className="btn sprite_playbar favor"></button>
            <button className="btn sprite_playbar share"></button>
          </div>
          <div className="right sprite_playbar">
            <button className="btn sprite_playbar volume"></button>
            <button
              className="btn sprite_playbar loop "
              onClick={handleChangePlayMode}
            ></button>
            <button className="btn sprite_playbar playlist"></button>
          </div>
        </BarOperator>
      </div>
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTimeEnded}
      />
    </PlayerBarWrapper>
  )
}

export default memo(AppPlayerBar)
