import axios from 'axios'
import type { AxiosInstance, InternalAxiosRequestConfig } from 'axios'
import type { HYRequestConfig } from './type'

class HYRequest {
  instance: AxiosInstance
  constructor(config: HYRequestConfig) {
    // 创建一个带有自定义配置的axios实例
    this.instance = axios.create(config)
    // 添加全局请求拦截器，这里默认啥也没改，直接返回
    this.instance.interceptors.request.use(
      (config) => {
        return config
      },
      (err) => {
        return err
      }
    )
    // 添加全局响应拦截器
    this.instance.interceptors.response.use(
      (res) => {
        return res.data
      },
      (err) => {
        return err
      }
    )
    // this.instance.interceptors.request.use(
    //   config.interceptors?.requestSuccessFn,
    //   config.interceptors?.requestFailureFn
    // )
    // 添加私有拦截器，它会覆盖/补充全局拦截器，保证灵活性。
    //举例：某个请求需要手动加上 token、或者需要特殊的错误处理，就可以通过这里的拦截器实现。
    this.instance.interceptors.request.use(
      config.interceptors?.requestSuccessFn as
        | ((
            config: InternalAxiosRequestConfig
          ) => InternalAxiosRequestConfig | Promise<InternalAxiosRequestConfig>)
        | undefined,
      config.interceptors?.requestFailureFn
    )
    this.instance.interceptors.response.use(
      config.interceptors?.responseSuccessFn,
      config.interceptors?.responseFailureFn
    )
  }

  request<T = any>(config: HYRequestConfig<T>) {
    // 1 执行请求拦截器
    if (config.interceptors?.requestSuccessFn) {
      config = config.interceptors.requestSuccessFn(config)
    }
    // 2 返回promise
    return new Promise<T>((resolve, reject) => {
      this.instance
        .request<any, T>(config) // 发起请求
        .then((res) => {
          // 3 执行响应拦截器
          if (config.interceptors?.responseSuccessFn) {
            res = config.interceptors.responseSuccessFn(res)
          }
          resolve(res) // 4 返回最终处理后的数据
        })
        .catch((err) => {
          reject(err)
        })
    })
  }
  get<T = any>(config: HYRequestConfig<T>) {
    return this.request({ ...config, method: 'GET' })
  }
  post<T = any>(config: HYRequestConfig<T>) {
    return this.request({ ...config, method: 'POST' })
  }
  delete<T = any>(config: HYRequestConfig<T>) {
    return this.request({ ...config, method: 'DELETE' })
  }
  patch<T = any>(config: HYRequestConfig<T>) {
    return this.request({ ...config, method: 'PATCH' })
  }
}

export default HYRequest

//在保留 Axios 功能的基础上，统一管理请求拦截/响应拦截，
// 同时允许 每个请求单独配置自己的拦截器，并且用 泛型保证返回值类型安全。
