import React, { useEffect } from 'react'
import './assets/css/index.less'
import { useRoutes } from 'react-router-dom'
import routes from './router'
import { Suspense } from 'react'

import AppHeader from './components/app-header'
import AppFooter from './components/app-footer'
import AppPlayerBar from './views/player/app-player-bar'
import { useAppDispatch } from './store'
import { fetchCurrentSongAction } from './views/player/store/player'
// import type { IRootState } from './store'
// import store from './store'

// interface IRootState {
//   counter: {
//     count: number
//     message: string
//   }
// }

// type GetStateFnType = typeof store.getState
// type IRootState = ReturnType<GetStateFnType>

function App() {
  // 获取某一首歌曲
  const dispatch = useAppDispatch()
  useEffect(() => {
    dispatch(fetchCurrentSongAction(2737866000))
  }, [])
  return (
    <div className="App">
      {/* 导入appheader组件*/}
      <AppHeader></AppHeader>

      <Suspense fallback="loading...">
        <div className="main">{useRoutes(routes)}</div>
      </Suspense>
      <AppFooter></AppFooter>
      {/* 播放器工具栏 */}
      <AppPlayerBar />
    </div>
  )
}

export default App
