import React from 'react'
import './assets/css/index.less'
import { useRoutes } from 'react-router-dom'
import routes from './router'
import { Suspense } from 'react'
import { useAppSelector, useAppDispatch, shallowEqualApp } from './store'
import { changeMessageAction } from './store/modules/counter'
import AppHeader from './components/app-header'
import AppFooter from './components/app-footer'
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
  // 使用 useAppSelector 钩子获取 Redux store 中的状态,并结合 shallowEqual 进行性能优化对前后两次 selector 返回的对象进行浅比较(shallow compare)只有当任何提取的值发生变化时，才会触发组件重新渲染
  const { count, message, address, height } = useAppSelector(
    (state) => ({
      count: state.counter.count,
      message: state.counter.message,
      address: state.counter.address,
      height: state.counter.height
    }),
    shallowEqualApp
  )
  // 事件处理函数
  const dispatch = useAppDispatch()
  function handleChangeMessage() {
    dispatch(changeMessageAction('哈哈'))
  }
  return (
    <div className="App">
      <AppHeader></AppHeader>

      <Suspense fallback="loading...">
        <div className="main">{useRoutes(routes)}</div>
      </Suspense>
      <AppFooter></AppFooter>
      <h2>当前计数：{count}</h2>
      <h2>当前消息：{message}</h2>
      <h2>当前地址：{address}</h2>
      <h2>当前身高：{height}</h2>
      <button onClick={handleChangeMessage}>修改message</button>
    </div>
  )
}

export default App
