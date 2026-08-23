//创建用户相关小仓库
import { defineStore } from 'pinia'
import type { UserState } from '@/store/modules/type/type'
//引入封装的本地存储方法  和读取数据的方法
import { setToken, getToken, removeToken } from '@/utils/token'
//引入接口函数
import { reqLogin, reqUserInfo, reqLogout } from '@/api/user/main'
import type { loginFormData, loginResponseData, userInfoResponseData } from '@/api/user/type'
//引入常量路由
import { constantRoute, asnycRoute, anyRoute } from '@/router/routes'
import router from '@/router'
import type { RouteRecordRaw } from 'vue-router'
import cloneDeep from 'lodash/cloneDeep'
//用于过滤当前用户需要展示的异步路由
function filterAsyncRoute(asnycRoute: any, routes: any) {
  return asnycRoute.filter((item: any) => {
    if (routes.includes(item.name)) {
      if (item.children && item.children.length > 0) {
        //硅谷333账号:product\trademark\attr\sku
        item.children = filterAsyncRoute(item.children, routes)
      }
      return true
    }
  })
}
//创建一个小仓库 use开头  代表是一个函数  第二个参数是一个对象
const useUserStore = defineStore('user', {
  //仓库的名字  必须唯一  用来区分不同的仓库
  state: (): UserState => {
    return {
      token: getToken(), //用户唯一标识token
      menuRoutes: constantRoute as unknown as RouteRecordRaw[], //仓库存储生成菜单需要的（路由）
      username: '',
      avatar: '',
      //存储当前用户是否包含某一个按钮
      buttons: []
    }
  },
  actions: {
    //用户登陆的方法
    async uesrLogin(data: loginFormData) {
      //登录请求
      const result: loginResponseData = await reqLogin(data)
      //登录成功
      if (result.code == 200) {
        //pinia仓库储存token
        //由于pinia /vuex存储数据其实利用js对象
        this.token = result.data as string
        //持久化存储token
        setToken(result.data as string)
        //保诚返回成功一个promise对象
        return 'ok'
      } //登录请求失败
      else {
        return Promise.reject(new Error(result.data))
      }
    },
    //获取用户信息的方法
    async userInfo() {
      let result: userInfoResponseData = await reqUserInfo()

      if (result.code == 200 && result.data) {
        this.username = result.data.name
        this.avatar = result.data.avatar
        this.buttons = result.data.button
        //计算当前用户需要展示的异步路由
        //计算当前用户需要展示的异步路由
        const userAsyncRoute = filterAsyncRoute(cloneDeep(asnycRoute), result.data.routes)
        //菜单需要的数据整理完毕
        this.menuRoutes = [...constantRoute, ...userAsyncRoute, anyRoute]
        //目前路由器管理的只有常量路由:用户计算完毕异步路由、任意路由动态追加
        ;[...userAsyncRoute, anyRoute].forEach((route: any) => {
          router.addRoute(route)
        })
        return 'ok'
      } else {
        return Promise.reject(new Error(result.message))
      }
    },
    async userLogout() {
      let result: loginResponseData = await reqLogout()
      if (result.code == 200) {
        //本地数据清空
        this.token = ''
        this.username = ''
        this.avatar = ''
        removeToken()
        return 'ok'
      } else {
        return Promise.reject(new Error(result.message))
      }
    }
  },
  getters: {}
})

//对外暴露小仓库
export default useUserStore
