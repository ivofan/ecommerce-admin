//小仓库setting组件配置
import { defineStore } from 'pinia'

const useSettingstore = defineStore('Settingstore', {
  state: () => {
    return {
      fold: false, //用户控制菜单折起
      refresh: false //用于控制刷新效果
    }
  }
})
export default useSettingstore
