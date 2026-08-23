<template>
  <div class="tabber">
    <div class="tabber-left">
      <breadcrumb></breadcrumb>
    </div>
    <div class="tabber-right">
      <setting></setting>
    </div>
  </div>
</template>
<script lang="ts" setup>
import breadcrumb from './breadcrumb/index.vue'
import setting from './setting/index.vue'
</script>
<style lang="scss">
.tabber {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.tabber-left {
  display: flex;
  align-items: center;
  margin-left: 10px;
}
.tabber-right {
  display: flex;
  align-items: center;
  gap: 10px;
}
img {
  display: flex;
}
</style>
