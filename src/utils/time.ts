//封装一个函数 获取时间 上午 下午 晚上
export const getTime = () => {
  let message = ''
  let hours = new Date().getHours()
  if (hours <= 9) {
    message = '上午'
  } else if (hours <= 14) {
    message = '下午'
  } else {
    hours <= 18
    message = '晚上'
  }
  return message
}
