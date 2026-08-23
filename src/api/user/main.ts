//统一用户 相关 接口
import request from '@/utils/request'
//引入数据类型
import type { loginFormData, loginResponseData, userInfoResponseData } from './type'
//统一管理接口
enum API {
  LOGIN_URL = '/admin/acl/index/login',
  USERINFO_URL = '/admin/acl/index/info',
  LOGOUT_URL = '/admin/acl/index/logout'
}

//登录接口
export const reqLogin = (data: loginFormData) => {
  return request.post<any, loginResponseData>(API.LOGIN_URL, data)
}

//用户信息接口
export const reqUserInfo = () => {
  return request.get<any, userInfoResponseData>(API.USERINFO_URL)
}
//退出登录
export const reqLogout = () => {
  return request.post<any, any>(API.LOGOUT_URL)
}
