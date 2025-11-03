import React, { memo, useRef, useState } from 'react'
import type { FC, ReactNode } from 'react'
import { useAppSelector } from '@/store'
import { shallowEqual } from 'react-redux'
import { BannerLeft, BannerWrapper, BannerRight, BannerControl } from './style'
import { Carousel } from 'antd'
import type { CarouselRef } from 'antd/es/carousel' // 导入 Carousel 的 Ref 类型
import classNames from 'classnames'

interface IProps {
  children?: ReactNode
}

const TopBanner: FC<IProps> = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  // 使用useRef来获取Carousel的引用,便于类型安全检查
  const bannerRef = useRef<CarouselRef>(null)
  // 从store中获取数据
  const { banners } = useAppSelector(
    (state) => ({
      banners: state.recommend.banners
    }),
    shallowEqual
  )

  // 点击事件处理函数, 用于切换轮播图，Carousel在ant design中具有prev和next方法
  function handlePrevClick() {
    bannerRef.current?.prev()
  }
  function handleNextClick() {
    bannerRef.current?.next()
  }
  // 轮播图切换前的圆点消失效果，当切换前的索引为-1，则与当前index不匹配，active: currentIndex === index设置无效
  function handleBeforeChange() {
    setCurrentIndex(-1)
  }
  function handleAfterChange(current: number) {
    // 这里可以处理轮播图切换后的逻辑，比如更新状态或执行其他操作

    setCurrentIndex(current)
  }
  //获取背景图片
  let backgroundImage
  if (currentIndex >= 0) {
    backgroundImage = banners[currentIndex]?.imageUrl || ''
  }
  if (backgroundImage) {
    backgroundImage = backgroundImage + '?imageView&blur=40x20' // 添加模糊效果
  }

  return (
    <BannerWrapper
      style={{
        backgroundImage: `url(${backgroundImage})`
      }}
    >
      <div className="banner wrap-v2">
        <BannerLeft>
          <Carousel
            autoplay={true}
            ref={bannerRef}
            effect="fade"
            dots={false}
            beforeChange={handleBeforeChange}
            afterChange={handleAfterChange}
          >
            {banners.map((item) => {
              return (
                <div className="banner-item" key={item.imageUrl}>
                  <img className="image" src={item.imageUrl} alt={item.title} />
                </div>
              )
            })}
          </Carousel>
          {/* 使用自定义指示器 */}
          <ul className="dots">
            {banners.map((item, index) => {
              return (
                <li key={item.imageUrl}>
                  <span
                    className={classNames('item', {
                      active: currentIndex === index
                    })}
                  ></span>
                </li>
              )
            })}
          </ul>
        </BannerLeft>
        <BannerRight></BannerRight>
        <BannerControl>
          <button className="btn left" onClick={handlePrevClick}></button>
          <button className="btn right" onClick={handleNextClick}></button>
        </BannerControl>
      </div>
    </BannerWrapper>
  )
}

export default memo(TopBanner)
