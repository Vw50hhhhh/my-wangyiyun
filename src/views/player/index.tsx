import React, { memo } from 'react'
import type { FC, ReactNode } from 'react'
import { PlayWrapper } from './style'
import { useAppSelector } from '@/store'

interface IProps {
  children?: ReactNode
}

const Player: FC<IProps> = () => {
  const { lyrics, lyricIndex } = useAppSelector((state) => ({
    lyrics: state.player.lyrics,
    lyricIndex: state.player.lyricIndex
  }))
  return (
    <PlayWrapper>
      <div></div>
    </PlayWrapper>
  )
}

export default memo(Player)
