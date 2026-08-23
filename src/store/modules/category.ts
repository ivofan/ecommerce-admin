//商品分类全局组件的小仓库
import { defineStore } from 'pinia'
import { reqC1, reqC2, reqC3 } from '@/api/product/attr'
import type { CategoryResponseData } from '@/api/product/attr/type'
import type { CategoryState } from './type/type'
const useCategoryStore = defineStore('Category', {
  state: () => {
    return {
      //存储一级分类的数据
      c1Arr: [],
      //存储一级分类的ID
      c1Id: '',
      //存储二级分类
      c2Arr: [],
      c2Id: '',
      //存储三级分类
      c3Arr: [],
      c3Id: ''
    }
  },
  actions: {
    resetCategory() {
      this.c1Id = ''
      this.c2Id = ''
      this.c3Id = ''
      this.c2Arr = []
      this.c3Arr = []
    },

    //获取一级分类的方法
    async getC1() {
      //发请求获取一级分类的数据
      const result = await reqC1()
      if (result.code == 200) {
        this.c1Arr = result.data
      }
    },
    //获取二级分类的数据
    async getC2() {
      //获取对应一级分类的下二级分类的数据
      const result: CategoryResponseData = await reqC2(this.c1Id)
      if (result.code == 200) {
        this.c2Arr = result.data
      }
    },
    //获取三级
    async getC3() {
      //发请求获取一级分类的数据
      const result = await reqC3(this.c2Id)
      if (result.code == 200) {
        this.c3Arr = result.data
      }
    }
  },
  getters: {}
})

export default useCategoryStore
