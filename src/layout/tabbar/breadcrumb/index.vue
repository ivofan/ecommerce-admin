<template>
<!-- 顶部左侧图标 -->
   <el-icon style="margin-right:10px" @click="changeIcon">
    <component :is="store.fold ? 'Fold' : 'Expand'"></component>
   </el-icon>
   <!-- 左侧面包屑 -->
    <el-breadcrumb separator-icon="ArrowRight">
      <el-breadcrumb-item v-for="(item, index) in route.matched" :key="index"
      v-show="item.meta.title"
      :to="item.path">
        <!-- 图标 -->
         <el-icon>
          <component :is="item.meta.icon"></component>
         </el-icon>
        <!-- 面包屑展示匹配路由 -->
<span style="margin:0px 3px">{{ item.meta.title }}</span>
      </el-breadcrumb-item>
    </el-breadcrumb>
  </template>

 <script lang="ts" setup>

 import useSettingstore from '@/store/modules/fold'

 // 初始化 store
 const store = useSettingstore()

 const changeIcon = () => {
   store.fold = !store.fold
 }
import { useRoute } from 'vue-router'
//获取路由对象
let route = useRoute()

</script>

  <style lang="scss">
  </style>