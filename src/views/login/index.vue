<template>
  <div>
    <van-nav-bar
      title="登录"
      left-arrow
      @click-left="$router.go(-1)"
    />
    <div class="container">
      <div class="title">
        <h3>手机号登录</h3>
        <p>未注册的手机号登录后将自动注册</p>
      </div>

      <div class="form">
        <div class="form-item">
          <input  class="inp" v-model="mobile" maxlength="11" placeholder="请输入手机号码" type="text">
        </div>
        <div class="form-item">
          <input class="inp" v-model="ImgUser" maxlength="5" placeholder="请输入图形验证码" type="text">
          <img v-if="ImgUrl" :src="ImgUrl" @click="getImg" alt="">
        </div>
        <div class="form-item">
          <input class="inp" v-model="captchCode" placeholder="请输入短信验证码" type="text">
          <button @click="getCode">
            {{ nowtime === totaltime? '获取验证码': nowtime + '秒后重新发送' }}
          </button>
        </div>
      </div>
      <div class="login-btn" @click="Login">登录</div>
    </div>
  </div>
</template>

<script>
import { getImg, GetCode, Login } from '@/api/login'

export default {
  name: 'LogIn',
  data () {
    return {
      ImgUrl: '', // 随机验证图的url
      ImgKey: '', // 随机验证图的key
      totaltime: 60,
      nowtime: 60, // 用于验证码辅助
      timer: null, // 计时器
      mobile: '17777777777', // 手机号
      captchCode: '246810', // 用户输入的验证码
      ImgUser: 'xxxx'// 用户输入的图形验证码
    }
  },
  created () {
    this.getImg()
  },
  beforeDestroy () {
    clearInterval(this.timer)
    this.timer = ''
  },
  methods: {
    async getImg () {
      const res = await getImg()
      this.ImgUrl = res.data.base64
      this.ImgKey = res.data.key
    },
    Vaildif () {
      if (!/^1[3-9]\d{9}$/.test(this.mobile)) {
        this.$toast('请输入正确的手机号码')
        return false
      }
      if (!/^\w{4}$/.test(this.ImgUser)) {
        this.$toast('请输入正确的图形字符')
        return false
      }
      return true
    },
    async getCode () {
      if (!this.Vaildif()) return
      if (!this.timer && this.nowtime === this.totaltime) {
        await GetCode(this.captchCode, this.ImgKey, this.mobile)
        this.$toast('短信已发送')
      }
      this.timer = setInterval(() => {
        this.nowtime -= 1
        if (this.nowtime <= 0) {
          clearInterval(this.timer)
          this.timer = ''
          this.nowtime = this.totaltime
        }
      }, 1000)
    },
    async Login () {
      if (!this.Vaildif()) {
        return
      }
      if (!/^\d{6}$/.test(this.captchCode)) {
        this.$toast('请输入正确的手机验证码')
        return
      }
      const res = await Login(this.mobile, this.captchCode)
      if (res.status === 200) {
        this.$toast('登录成功')
        this.$store.commit('User/setUserInfo', res.data)
        const url = this.$route.query.backUrl
        this.$router.replace(url || '/')
      }
    }
  }
}
</script>

<style lang="less" scoped>
.container {
  padding: 49px 29px;

  .title {
    margin-bottom: 20px;
    h3 {
      font-size: 26px;
      font-weight: normal;
    }
    p {
      line-height: 40px;
      font-size: 14px;
      color: #b8b8b8;
    }
  }

  .form-item {
    border-bottom: 1px solid #f3f1f2;
    padding: 8px;
    margin-bottom: 14px;
    display: flex;
    align-items: center;
    .inp {
      display: block;
      border: none;
      outline: none;
      height: 32px;
      font-size: 14px;
      flex: 1;
    }
    img {
      width: 94px;
      height: 31px;
    }
    button {
      height: 31px;
      border: none;
      font-size: 13px;
      color: #cea26a;
      background-color: transparent;
      padding-right: 9px;
    }
  }

  .login-btn {
    width: 100%;
    height: 42px;
    margin-top: 39px;
    background: linear-gradient(90deg,#ecb53c,#ff9211);
    color: #fff;
    border-radius: 39px;
    box-shadow: 0 10px 20px 0 rgba(0,0,0,.1);
    letter-spacing: 2px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>
