//用户信息数据
//此函数执行会返回一个数组 数组里面包含用户信息
const createUserList = {
  data: [
    {
      id: 1,
      username: 'admin',
      password: '111111',
      nickName: '管理员',
      avatar: 'https://wpimg.wallstcn.com/f778738c-e4f8-4870-b634-56703b4acafe.gif',
      token: 'admin-token'
    },
    {
      id: 2,
      username: 'editor',
      password: '111111',
      nickName: '编辑',
      avatar: 'https://wpimg.wallstcn.com/f778738c-e4f8-4870-b634-56703b4acafe.gif',
      token: 'editor-token'
    }
  ]
}

//对外暴露数组：数组里面包含两个接口 登陆接口 和 获取用户信息接口
export default [
  //用户登陆接口
  {
    url: '/api/user/login',
    type: 'post',
    response: ({ body }: any) => {
      //获取用户输入的账号和密码
      const { username, password } = body
      //判断用户输入的账号和密码是否正确
      const checkUser = createUserList.data.some(
        (user) => user.username === username && user.password === password
      )
      //没有用户返回信息失败
      if (!checkUser) {
        return {
          code: 201,
          data: { message: '账号或密码错误' }
        }
      }
      const { token }: any = checkUser
      return { code: 200, data: { token } }
    }
  },
  //获取用户信息接口
  {
    url: '/api/user/info',
    type: 'get',
    response: ({ config }: { config: any }) => {
      // 先判空防止报错
      if (!config || !config.headers) {
        return { code: 401, msg: '未携带token' }
      }
      //获取请求头携带token
      const token = config.headers.token
      //判断用户输入的账号和密码是否正确
      const checkUser = createUserList.data.some((user) => user.token === token)
      if (!checkUser) {
        return {}
      }
      //有 返回成功信息
      return { code: 200, data: { checkUser } }
    }
  }
]
