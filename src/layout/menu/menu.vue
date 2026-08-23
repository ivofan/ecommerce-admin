<template>
  <template v-for="item in menuList" :key="item.path" :index="item.path">
    <!-- 没有子路由 -->
    <el-menu-item v-if="!item.children && !item.meta?.hidden" :index="item.path" @click="getRoute">
      <el-icon>
        <component :is="item.meta?.icon" v-if="item.meta?.icon"></component>
      </el-icon>
      <template #title>
        <span>{{ item.meta?.title }}</span>
      </template>
    </el-menu-item>
    <!-- 有且仅有一个子路由 -->
    <el-menu-item
      v-if="item.children && item.children.length == 1"
      :index="item.children[0].path"
      @click="getRoute"
    >
      <el-icon v-if="item.children[0].meta?.icon">
        <component :is="item.children[0].meta.icon"></component>
      </el-icon>
      <template #title>
        <span>{{ item.children[0].meta?.title }}</span>
      </template>
    </el-menu-item>
    <!-- 有多个子路由 -->
    <el-sub-menu v-if="item.children && item.children.length > 1" :index="item.path">
      <template #title>
        <el-icon>
          <component :is="item.meta.icon"></component>
        </el-icon>
        <span>{{ item.meta?.title }}</span>
      </template>
      <Menu :menuList="item.children"></Menu>
    </el-sub-menu>
  </template>
</template>
<script lang="ts" setup>
import { useRouter } from 'vue-router'
defineProps(['menuList'])
defineOptions({
  name: 'Menu'
})

//获取路由器对象
let router = useRouter()
const getRoute = (route: any) => {
  //路由跳转
  router.push(route.index)
}
</script>
<script lang="ts">
export default {
  name: 'Menu'
}
</script>
<style scoped></style>
