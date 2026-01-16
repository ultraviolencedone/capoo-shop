// 用于封装所有登录相关的接口
import request from '@/utils/request'
// 获取验证码图片
export const getImg = () => {
  return request.get('/captcha/image')
}
// 发送验证码
export const GetCode = (captchaCode, captchaKey, mobile) => {
  return request.post('/captcha/sendSmsCaptcha', {
    form: {
      captchaCode,
      captchaKey,
      mobile
    }
  })
}
// 登录
export const Login = (mobile, smsCode) => {
  return request.post('/passport/login', {
    form: {
      isParty: false,
      partyData: {},
      mobile,
      smsCode
    }
  })
}
