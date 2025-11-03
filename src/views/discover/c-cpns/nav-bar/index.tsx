import React, { memo } from 'react'
import type { FC, ReactNode } from 'react'
import { NavWrapper } from './style'
import { Link, NavLink } from 'react-router-dom'
import { discoverMenu } from '@/assets/data/local_data'

interface IProps {
  children?: ReactNode
}

const NavBar: FC<IProps> = () => {
  return (
    <NavWrapper className="">
      <div className="nav wrap-v1">
        {discoverMenu.map((item) => {
          return (
            <div className="item">
              <NavLink to={item.link} key={item.title}>
                {item.title}
              </NavLink>
            </div>
          )
        })}
      </div>
    </NavWrapper>
  )
}

export default memo(NavBar)
