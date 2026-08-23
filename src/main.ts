import { createApp } from 'vue'

import App from './App.vue'

//引入仓库
import pinia from './store'
import router from './router'
//引入 ellement-plus 插件 与 样式
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
//引入项目全局样式
import '@/styles/index.scss'

//配置element-plus 国际化

//@ts-ignore
import zhCn from 'element-plus/es/locale/lang/zh-cn'
//获取应用 实例对象
const app = createApp(App)
//安装 ElementPlus 插件
app.use(ElementPlus, {
  locale: zhCn
})
import gloablComponent from './components/index'
app.use(gloablComponent)

import '@/permisstion.ts'
//注册仓库
app.use(pinia)
//注册模板路由
app.use(router)

//将应用挂载到挂载点上
app.mount('#app')
