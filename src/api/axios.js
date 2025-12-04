import axios from 'axios'

// 创建Axios实例
const instance = axios.create({
  baseURL: 'http://localhost:3000/api', // 后端API地址
  timeout: 10000, // 请求超时时间
})

// 请求拦截器
instance.interceptors.request.use(
  (config) => {
    // 在这里可以添加认证信息，如token
    // const token = localStorage.getItem('token')
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`
    // }
    return config
  },
  (error) => {
    // 请求错误处理
    return Promise.reject(error)
  }
)

// 响应拦截器
instance.interceptors.response.use(
  (response) => {
    // 在这里可以统一处理响应数据
    return response.data
  },
  (error) => {
    // 响应错误处理
    if (error.response) {
      // 服务器返回错误
      switch (error.response.status) {
        case 401:
          // 未授权，跳转到登录页
          break
        case 403:
          // 禁止访问
          break
        case 404:
          // 资源未找到
          break
        case 500:
          // 服务器内部错误
          break
        default:
          // 其他错误
      }
    } else if (error.request) {
      // 请求发出但没有收到响应
      console.log('请求发出但没有收到响应:', error.request)
    } else {
      // 请求配置错误
      console.log('请求配置错误:', error.message)
    }
    return Promise.reject(error)
  }
)

export default instance