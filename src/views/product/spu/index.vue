<template>
  <div>
    <!-- 三级分类 -->
    <Category :scene="scene"></Category>
    <div v-show="scene == 0">
      <el-card style="margin: 10px 10px">
        <el-button
          @click="addSpu"
          type="primary"
          size="default"
          icon="Plus"
          :disabled="categoryStore.c3Id ? false : true"
        >
          添加SPU
        </el-button>
        <el-table border style="margin: 10px 10px" :data="records">
          <el-table-column label="序号" type="index" align="center" width="80px"></el-table-column>
          <el-table-column label="SPU名称" prop="spuName"></el-table-column>
          <el-table-column
            label="SPU描述"
            prop="description"
            show-overflow-tooltip
          ></el-table-column>
          <el-table-column label="SPU操作">
            <!-- row:即为已有的SPU对象 -->
            <template #="{ row }">
              <el-button
                type="primary"
                size="default"
                icon="Plus"
                title="添加SKU"
                @click="addSku(row)"
              ></el-button>
              <el-button
                @click="updateSpu(row)"
                type="primary"
                size="default"
                icon="Edit"
                title="修改SPU"
              ></el-button>
              <el-button
                type="primary"
                size="default"
                icon="View"
                title="查看SKU列表"
                @click="findSku(row)"
              ></el-button>
              <el-popconfirm
                :title="`你确定删除${row.spuName}?`"
                width="200px"
                @confirm="deleteSpu(row)"
              >
                <template #reference>
                  <el-button
                    type="primary"
                    size="default"
                    icon="Delete"
                    title="删除SPU"
                  ></el-button>
                </template>
              </el-popconfirm>
            </template>
          </el-table-column>
        </el-table>
      </el-card>
      <!-- 分页器 -->
      <el-pagination
        v-model:current-page="pageNo"
        v-model:page-size="pageSize"
        :page-sizes="[3, 5, 7, 9]"
        :background="true"
        layout=" prev, pager, next, jumper,->, sizes,total"
        :total="total"
        @current-change="getHasSpu"
        @size-change="changeSize"
      />
      <!-- dialog对话框:展示已有的SKU数据 -->
      <el-dialog v-model="show" title="SKU列表">
        <el-table border :data="skuArr">
          <el-table-column label="SKU名字" prop="skuName"></el-table-column>
          <el-table-column label="SKU价格" prop="price"></el-table-column>
          <el-table-column label="SKU重量" prop="weight"></el-table-column>
          <el-table-column label="SKU图片">
            <template #="{ row }">
              <img :src="row.skuDefaultImg" style="width: 100px; height: 100px" />
            </template>
          </el-table-column>
        </el-table>
      </el-dialog>
    </div>

    <SpuForm ref="spu" v-if="scene == 1" @changeScene="changeScene"></SpuForm>
    <SkuForm ref="sku" v-if="scene == 2" @changeScene="changeScene"></SkuForm>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onUnmounted } from 'vue'
import Category from '@/components/Category/index.vue'
import SpuForm from './spuForm.vue'
import SkuForm from './SkuForm.vue'
import useCategoryStore from '@/store/modules/category'
const categoryStore = useCategoryStore()
import type { HasSpuResponseData } from '@/api/product/spu/type'
import type { SpuData, SkuData, SkuInfoData } from '@/api/product/spu/type'
import { reqHasSpu, reqDeleteSpu, reqSkuList } from '@/api/product/spu'
import { ElMessage } from 'element-plus'
import { nextTick } from 'vue'
//场景的数据
let scene = ref<number>(0)
//分页器默认页码
let pageNo = ref<number>(1)
//每一页展示几条数据
let pageSize = ref<number>(3)
//总条数
let total = ref<number>(0)
//已有的SPU数据
let records = ref<any[]>([])
//获取子组件实例
let spu = ref<any>()
let sku = ref<any>()
//存储全部的SKU数据
let skuArr = ref<SkuData[]>([])
let show = ref<boolean>(false)
//查看SKU列表的数据
const findSku = async (row: SpuData) => {
  let result: SkuInfoData = await reqSkuList(row.id as number)
  if (result.code == 200) {
    skuArr.value = result.data
    //对话框显示出来
    show.value = true
  }
}
// 删除SPU
const deleteSpu = async (spuInfo: SpuData) => {
  await reqDeleteSpu(spuInfo.id)
  ElMessage.success('SPU删除成功！')
  // 刷新列表
  getHasSpu()
}
//添加SKU按钮的回调
const addSku = async (row: SpuData) => {
  //点击添加SKU按钮切换场景为2
  scene.value = 2
  await nextTick()
  //调用子组件的方法初始化添加SKU的数据
  sku.value.initSkuData(categoryStore.c1Id, categoryStore.c2Id, row)
}
//此方法执行:可以获取某一个三级分类下全部的已有的SPU
const getHasSpu = async (pager = 1) => {
  //修改当前页码
  pageNo.value = pager
  let result: HasSpuResponseData = await reqHasSpu(pageNo.value, pageSize.value, categoryStore.c3Id)
  console.log('spu列表数据', result.data.records)
  if (result.code == 200) {
    records.value = result.data.records
    total.value = result.data.total
    console.log('赋值后的records', records.value)
  }
}
//分页器下拉菜单发生变化的时候触发
const changeSize = () => {
  getHasSpu()
}
//监听三级分类ID变化
watch(
  () => categoryStore.c3Id,
  () => {
    //当三级分类发生变化的时候清空对应的数据
    records.value = []
    //务必保证有三级分类ID
    if (!categoryStore.c3Id) return
    getHasSpu()
  }
)
//添加新的SPU按钮的回调
const addSpu = async () => {
  //切换为场景1:添加与修改已有SPU结构->SpuForm
  scene.value = 1
  //点击添加SPU按钮,调用子组件的方法初始化数据
  await nextTick()
  spu.value.initAddSpu(categoryStore.c3Id)
}

//修改已有的SPU的按钮的回调
const updateSpu = async (row: SpuData) => {
  //切换为场景1:添加与修改已有SPU结构->SpuForm
  scene.value = 1
  await nextTick()
  //调用子组件实例方法获取完整已有的SPU的数据!
  spu.value.initHasSpuData(row)
}
const changeScene = async (sceneInfo: number | { flag: number; params: string }) => {
  console.log('【收到事件】', sceneInfo)
  if (typeof sceneInfo === 'number') {
    scene.value = sceneInfo
  } else {
    scene.value = sceneInfo.flag
    console.log('赋值scene = ', scene.value)

    if (sceneInfo.params === 'update') {
      await getHasSpu()
    } else {
      pageNo.value = 1
      await getHasSpu()
    }
  }
  console.log('【最终scene】', scene.value)
}
onUnmounted(() => {
  categoryStore.resetCategory()
})
</script>

<style lang="scss" scoped></style>
