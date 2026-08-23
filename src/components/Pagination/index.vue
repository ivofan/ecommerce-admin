<template>
  <el-pagination
    v-model:current-page="currentPage"
    v-model:page-size="pageSize"
    :page-sizes="[10, 20, 50, 100]"
    :total="total"
    layout="total, sizes, prev, pager, next, jumper"
    @size-change="handleSizeChange"
    @current-change="handleCurrentChange"
  />
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'

interface Props {
  total: number
  page?: number
  limit?: number
}

const props = withDefaults(defineProps<Props>(), {
  page: 1,
  limit: 10
})

const emit = defineEmits<{
  (e: 'pagination', payload: { page: number; limit: number }): void
}>()

const currentPage = ref(props.page)
const pageSize = ref(props.limit)

const handleSizeChange = (val: number) => {
  pageSize.value = val
  emit('pagination', { page: currentPage.value, limit: val })
}

const handleCurrentChange = (val: number) => {
  currentPage.value = val
  emit('pagination', { page: val, limit: pageSize.value })
}

watch(
  () => props.page,
  (val) => {
    currentPage.value = val
  }
)

watch(
  () => props.limit,
  (val) => {
    pageSize.value = val
  }
)
</script>
