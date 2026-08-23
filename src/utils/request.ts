//引入用户相关仓库
import useUserStore from '@/store/modules/user'
//进行axios 二次封装
import axios from 'axios'
//第一步：利用axios 对象的create方法 创建axios实例
const request = axios.create({
  //基础路径·
  baseURL: '/api',
  timeout: 5000
})
//第二步：request 实例 添加请求与响应 拦截器
request.interceptors.request.use((config) => {
  const userStore = useUserStore()
  if (userStore.token) {
    config.headers.token = userStore.token
  }
  //config配置对象，headers请求头，经常给服务器端携带公共参数
  //返回配置对象
  return config
})
//第三步：响应拦截器
request.interceptors.response.use(
  (res) => {
    //返回请求数据
    return res.data
  },
  (err) => {
    return Promise.reject(err)
  }
)

//对外暴露
export default request
