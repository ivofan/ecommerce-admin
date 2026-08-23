//通过vue-router插件实现 模板路由配置
import { createRouter, createWebHashHistory } from 'vue-router'
import { constantRoute } from './routes'
//创建路由器
let router = createRouter({
  //路由模式
  history: createWebHashHistory(),
  //路由规则
  routes: constantRoute as any,
  //滚动行为
  scrollBehavior: () => ({ left: 0, top: 0 })
})

export default router
