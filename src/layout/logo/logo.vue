<template>
  <div class="logo">
    <img src="/light.svg" alt="Logo" />
    <p :class="{ fold: store.fold }">后台管理系统</p>
  </div>
</template>

<script lang="ts" setup>
import useSettingstore from '@/store/modules/fold'
const store = useSettingstore()
</script>

<style lang="scss" scoped>
.logo {
  width: 100%;
  height: $base-menu-logo-height;
  display: flex;
  align-items: center;
}
.logo img {
  width: 60px;
  height: 100%;
  object-fit: contain;
}
.logo p {
  margin-left: 20px;
  font-size: 20px;
  font-weight: bold;
  color: #bdbabb;
  &.fold {
    display: none;
  }
}
</style>
