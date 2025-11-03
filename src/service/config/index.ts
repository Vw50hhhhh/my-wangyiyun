// 网易云音乐api
export const BASE_URL = 'http://codercba.com:9002'

// 超时时间
export const TIME_OUT = 10000
//开发环境还是生产环境
if (process.env.NODE_ENV === 'development') {
  console.log('当前是开发环境')
} else {
  console.log('当前是生产环境')
}
