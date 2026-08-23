import type { RouteRecordRaw } from 'vue-router'
import type { CategoryObj } from '@/api/product/attr/type'
//定义小仓库数据state的ts类型
export interface UserState {
  token: string | null
  menuRoutes: RouteRecordRaw[] //动态路由
  username: string
  avatar: string
  buttons: string[]
}
export interface CategoryState {
  c1Id: string | number
  c1Arr: CategoryObj[]
  c2Arr: CategoryObj[]
  c2Id: string | number
  c3Arr: CategoryObj[]
  c3Id: string | number
}
