//引入项目中全部的全局组件
import SVGIcon from './SVGIcon/index.vue'
import Pagination from './Pagination/index.vue'
//引入element-plus组件
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

//全局对象
const allGolbalComponent: any = {
  SVGIcon,
  Pagination
}
//对外暴露
export default {
  install(app: any) {
    //注册项目全部全局组件
    Object.keys(allGolbalComponent).forEach((key) => {
      app.component(key, allGolbalComponent[key])
    })
    //注册element-plus全部图标组件
    for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
      app.component(key, component)
    }
  }
}
