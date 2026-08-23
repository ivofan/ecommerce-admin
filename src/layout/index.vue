<template>
  <div class="layout_container">
    <!-- 左侧菜单 -->
    <div class="layout_slider" :class="{ fold: store.fold }">
      <!-- logo组件 -->
      <Logo />
      <!-- 滚动组件里放菜单组件 -->
      <el-scrollbar class="scrollbar">
        <el-menu
          :default-active="route.path"
          active-text-color="pink"
          background-color="rgb(254, 249, 235)"
          :collapse="store.fold"
        >
          <!-- 根据路由动态生成菜单 -->
          <Menu :menuList="useUserStore().menuRoutes"></Menu>
        </el-menu>
      </el-scrollbar>
    </div>
    <!-- 顶部导航 -->
    <div class="layout_header" :class="{ fold: store.fold }">
      <Tabbar></Tabbar>
    </div>
    <!-- 主要内容 -->
    <div class="layout_main" :class="{ fold: store.fold }">
      <Main></Main>
    </div>
  </div>
</template>
<script lang="ts" setup>
//获取路由对象
import { useRoute } from 'vue-router'

//引入logo组件
import Logo from './logo/logo.vue'
// 引入menu组件
import Menu from './menu/menu.vue'
//引入Main
import Main from './main/index.vue'
//引入tabbar组件
import Tabbar from './tabbar/index.vue'

import useUserStore from '@/store/modules/user'
import useSettingstore from '@/store/modules/fold'
const store = useSettingstore()

//获取路由对象
let route = useRoute()
</script>
<script lang="ts">
export default {
  name: 'Layout'
}
</script>

<style lang="scss" scoped>
.layout_container {
  width: 100%;
  height: 100vh;
  position: relative;
  display: flex;
}
.layout_slider {
  width: $base-menu-width;
  height: 100vh;
  position: absolute;
  background-color: $base-menu-bg-color;
  transition: all 0.3s;
  &.fold {
    width: $base-menu-min-width;
  }
}
.layout_slider .scrollbar {
  height: calc(100vh - #{$base-header-height});
  width: 100%;
  background-color: $base-menu-bg-color;
  .el-menu {
    border-right: none;
  }
}

.layout_header {
  width: calc(100% - #{$base-menu-width});
  height: $base-header-height;
  position: absolute;
  top: 0px;
  left: $base-menu-width;
  transition: all 0.3s;
  &.fold {
    width: calc(100vw - #{$base-menu-min-width});
    left: $base-menu-min-width;
  }
}
.layout_main {
  top: $base-header-height;
  left: $base-menu-width;
  height: calc(100vh - #{$base-header-height});
  position: absolute;
  width: calc(100% - #{$base-menu-width});
  background-color: pink;
  padding: 20px;
  overflow: auto;
  transition: all 0.3s;
  &.fold {
    width: calc(100vw - #{$base-menu-min-width});
    left: $base-menu-min-width;
  }
  ::webkit-scrollbar {
    width: 20px;
  }
  ::webkit-scrollbar-track {
    background-color: #f1f1f1;
    display: none;
  }
  ::webkit-scrollbar-thumb {
    width: 20px;
    background-color: #ccc;
    border-radius: 10px;
  }
}
</style>
