<template>
  <div class="login">
    <img src="./img/bg.jpg" class="bg">
    <input v-model="mobile" type="text" name="mobile" id="mobile" placeholder="请输入手机号码" maxlength="11">
    <input v-model="password" type="password" name="password" id="password" placeholder="登录密码">
    <div class="submit" @click.stop="submit"></div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { Dialog } from 'vant'
import { login } from '../../utils/auth'

const router = useRouter()
let mobile = $ref('')
let password = $ref('')
const submit = () => {
  if (login(mobile, password)) router.replace('/')
  else Dialog({
    title: '标题',
    message: '用户名或密码错误',
  });
}
</script>

<style lang="scss" scoped>
.login {
  input {
    padding-left: 16px;
    width: 600px;
    height: 50px;
    color: #3d3d3d;
    font-size: 25px;
    user-select: auto;
    line-height: 50px;
    letter-spacing: 0.2px;

    &::placeholder {
      color: #9e9ea0;
    }
  }

  #mobile {
    position: absolute;
    top: 364px;
    left: 30px;
  }

  #password {
    position: absolute;
    top: 454px;
    left: 30px;
  }

  .submit {
    position: absolute;
    top: 612px;
    left: 26px;
    width: 698px;
    height: 76px;
  }
}
</style>
