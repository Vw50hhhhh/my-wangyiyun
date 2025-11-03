import React, { memo } from 'react'
import type { FC, ReactNode } from 'react'
import { RankingItemWrapper } from './style'
import { getImageSize } from '@/utils/format'
import { useAppDispatch } from '@/store'
import { fetchCurrentSongAction } from '@/views/player/store/player'

interface IProps {
  children?: ReactNode
  itemData?: any
}

const TopRankingItem: FC<IProps> = (props) => {
  const { itemData } = props
  const tracks = itemData.tracks || []
  const dispatch = useAppDispatch()
  function handlePlayClick(id: number) {
    dispatch(fetchCurrentSongAction(id))
  }
  return (
    <RankingItemWrapper>
      <div className="header">
        <div className="image">
          <img src={getImageSize(itemData.coverImgUrl, 80)} alt="" />
          {/* 蒙版 a标签 */}
          <a href="" className="sprite_cover"></a>
        </div>
        <div className="info">
          <div className="name">{itemData.name}</div>
          <div>
            <div className="sprite_02 btn play"></div>
            <div className="sprite_02 btn favor"></div>
          </div>
        </div>
      </div>
      <div className="list">
        {tracks.slice(0, 10).map((item: any, index: number) => {
          return (
            <div className="item" key={item.id}>
              <div className="index">{index + 1}</div>
              <div className="info">
                <div className="name">{item.name}</div>
                <div className="operate">
                  <div
                    className="btn sprite_02 play"
                    onClick={() => handlePlayClick(item.id)}
                  ></div>
                  <div className="btn sprite_icon2 add"></div>
                  <div className="btn sprite_02 favor"></div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
      <div className="footer">
        <a href="#/discover/ranking" className="more">
          查看全部 &gt;
        </a>
      </div>
    </RankingItemWrapper>
  )
}

export default memo(TopRankingItem)
