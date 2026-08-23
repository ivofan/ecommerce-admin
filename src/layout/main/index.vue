<template>
  <div class="router_container">
    <!-- 路由组件的出口位置 -->
    <router-view v-slot="{ Component }">
      <transition name="fade" mode="out-in">
        <!-- 渲染子路由组件 -->
        <component :is="Component" v-if="flag" />
      </transition>
    </router-view>
  </div>
</template>
<script lang="ts" setup>
import { watch, ref, nextTick } from 'vue'
import useSettingstore from '@/store/modules/setting'
const store = useSettingstore()
//控制当前组件是否销毁重建
let flag = ref(true)
//监听仓库内部的数据是否发生变化，如果发生变化，说明用户点击过刷新按钮
watch(
  () => store.refresh,
  () => {
    //点击刷新按钮：路由组件销毁
    flag.value = false
    nextTick(() => {
      flag.value = true
    })
  }
)
</script>
<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
