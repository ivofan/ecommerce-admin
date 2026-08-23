//封装本地存储数据和与读取数据的方法
export const setToken = (token: string) => {
  localStorage.setItem('TOKEN', token)
}

export const getToken = (): string | null => {
  return localStorage.getItem('TOKEN')
}
export const removeToken = () => {
  localStorage.removeItem('TOKEN')
}
