<template>
  <div class="login_container">
    <el-row>
      <el-col :span="12" :xs="0"></el-col>
      <el-col :span="12" :xs="24">
        <el-form class="login_form" :model="loginForm" :rules="rules" ref="loginFormref">
          <h1>Hello</h1>
          <h2>欢迎来到硅谷甄选</h2>
          <el-form-item prop="username">
            <el-input
              :prefix-icon="User"
              placeholder="请输入用户名"
              v-model="loginForm.username"
            ></el-input>
          </el-form-item>
          <el-form-item prop="password">
            <el-input
              type="password"
              :prefix-icon="Lock"
              placeholder="请输入密码"
              v-model="loginForm.password"
              show-password
            ></el-input>
          </el-form-item>
          <el-form-item>
            <el-button class="login_btn" type="primary" @click="login">登录</el-button>
          </el-form-item>
        </el-form>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { User, Lock } from '@element-plus/icons-vue'
import { reactive, ref } from 'vue'
import useUserStore from '@/store/modules/user'
//引入登录提示信息组件
import { ElNotification } from 'element-plus'
//引入封装的获取时间函数
import { getTime } from '@/utils/time'
//引入路由器
import { useRouter, useRoute } from 'vue-router'
const userStore = useUserStore()

//获取路由器
let $router = useRouter()
let $route = useRoute()
//定义变量控制按钮加载效果
let loading = ref(false)

// 收集表单数据
let loginForm = reactive({
  username: 'admin',
  password: '111111'
})
//获取表单组件
let loginFormref = ref()
//登录按钮回调
const login = async () => {
  //保证校验通过再发送登录请求
  await loginFormref.value.validate()
  //开启加载效果
  loading.value = true
  try {
    //保证登录成功才跳转
    await userStore.uesrLogin(loginForm)
    //判断登录路径是否有query参数
    const redirect: any = $route.query.redirect
    //编程式导航 没有就跳转到首页
    $router.push({ path: redirect || '/' })
    //登录提示信息
    ElNotification({
      message: '欢迎回来',
      type: 'success',
      title: `Hi,${getTime()}好`
    })
    //登陆成功加载效果也消失、
    loading.value = false
  } catch (error) {
    //登录失败提示信息
    loading.value = false
    ElNotification({
      message: (error as Error).message,
      type: 'error',
      title: '请检查账号密码'
    })
  }
}
//定义表单验证规则
const rules = {
  //规则对象属性required 代表字段必须要进行校验的
  //trigger 代表触发校验的时机 blur 代表失去焦点 change 代表内容改变
  username: [
    { required: true, message: '用户名不能为空', trigger: 'blur' },
    { required: true, max: 10, min: 2, message: '用户名长度至少2位', trigger: 'change' }
  ],
  password: [
    { required: true, message: '密码不能为空', trigger: 'blur' },
    { required: true, max: 15, min: 2, message: '密码长度至少2位', trigger: 'change' }
  ]
}
</script>

<style lang="scss" scoped>
.login_container {
  width: 100%;
  height: 100vh;
  background: url('@/assets/images/background.jpg') no-repeat;
  background-size: cover;
}
.login_form {
  width: 70%;
  position: relative;
  top: 30vh;
  background: url('@/assets/images/login_form.png') no-repeat;
  background-size: cover;
  padding: 30px;
  h1 {
    font-size: 35px;
    color: #fff;
  }
  h2 {
    font-size: 18px;
    color: #fff;
    margin-top: 20px;
    margin-bottom: 10px;
  }
  .login_btn {
    width: 100%;
    background-color: #409eff;
    border-color: #409eff;
    color: #fff;
  }
}
</style>
