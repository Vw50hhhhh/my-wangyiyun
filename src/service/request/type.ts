import type { AxiosRequestConfig, AxiosResponse } from 'axios'

// 定义拦截器接口
export interface HYInterceptors<T = AxiosResponse> {
  // 请求成功时对配置进行修改 参数+返回值
  requestSuccessFn?: (config: AxiosRequestConfig) => AxiosRequestConfig
  // 请求失败时对错误进行处理
  requestFailureFn?: (err: any) => any
  // 响应成功时对数据进行处理
  responseSuccessFn?: (res: T) => T
  // 响应失败时对错误进行处理
  responseFailureFn?: (err: any) => any
}
// 对AxiosRequestConfig配置进行扩展，添加 interceptors 属性
export interface HYRequestConfig<T = AxiosResponse> extends AxiosRequestConfig {
  interceptors?: HYInterceptors<T>
}

// 在项目里我对 Axios 的 AxiosRequestConfig 做了扩展，增加了一个泛型的 interceptors 字段，
// 这样每个请求都可以自定义拦截逻辑，比如在请求前自动加 token，在响应后统一提取 data。相比直接用 Axios 全局拦截器，
// 这种方式更灵活，同时利用 TypeScript 泛型让响应结果有明确的类型，避免了 any 类型污染。
