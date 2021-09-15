<template>
  <div class="health-code">
    <div class="debug" v-debug></div>
    <div class="name-container" v-click10="setHealthCodeInfo">
      <img class="hide-icon" src="./img/hide.jpg" v-if="!show" @click.stop="show = true">
      <img class="show-icon" src="./img/show.jpg" v-if="show" @click.stop="show = false">
      <div class="name">{{ show ? info?.name : info?.name.replace(/.(.*)/, '*$1') }}</div>
      <div class="id-card">{{
          show ? info?.idCard : info?.idCard.replace(/(\d{2}).*(\d{3})/, '$1*************$2')
        }}
      </div>
    </div>
    <div class="green-container" v-if="color === 'green'">
      <img src="./img/bg1-1.jpg" class="bg">
      <div class="green-text">未见异常(绿码)</div>
      <div class="time" v-click10="setTime">{{ dayjs(timestamp).format('YYYY-MM-DD HH:mm:ss') }}</div>
      <div class="qrcode-container border">
        <img class="qrcode" :src="greenQrcode" @click.stop="color = 'yellow'">
        <img class="logo" src="./img/logo1.png">
      </div>
      <div class="random-code">{{ randomCode }}</div>
      <img src="./img/bg2.jpg" class="bg">
    </div>
    <div class="yellow-container" v-if="color === 'yellow'">
      <img src="./img/bg1-2.jpg" class="bg">
      <router-link class="reason" to="/reason"></router-link>
      <div class="time" v-click10="setTime">{{ dayjs(timestamp).format('YYYY-MM-DD HH:mm:ss') }}</div>
      <div class="qrcode-container">
        <img class="qrcode" :src="yellowQrcode" @click.stop="color = 'green'">
        <img class="logo" src="./img/logo2.png">
      </div>
      <div class="random-code">{{ randomCode }}</div>
      <img src="./img/bg2.jpg" class="bg">
    </div>
    <div class="check-container">
      <img src="./img/check1.jpg" class="bg">
      <router-link class="journey" to="/journey"></router-link>
    </div>
    <div class="bg3-container">
      <img src="./img/bg3.jpg" class="bg">
    </div>
  </div>
</template>

<script setup>
import dayjs from 'dayjs'
import QRCode from 'qrcode'
import { onMounted } from 'vue'
import infoList from './infoList'

let info = $ref(null)
let show = $ref(false)
let check = $ref(false)
let timestamp = $ref(dayjs())

setInterval(() => {
  timestamp = timestamp.add(1, 'second')
}, 1000)

const checkDate = dayjs().subtract(1, 'day').format('YYYY-MM-DD')
const randomCode = `${`${Math.random()}`.substr(-4)} ${`${Math.random()}`.substr(-4)} ${`${Math.random()}`.substr(-4)}`
const encryptCode = btoa(btoa(btoa(btoa(btoa(btoa(btoa(randomCode)))))))

let color = $ref('green')
let greenQrcode = await QRCode.toDataURL(encryptCode, {
  errorCorrectionLevel: 'high',
  margin: 0,
  width: 182,
  color: {
    dark: '#00C568',
    light: '#FFFFFF'
  }
})
let yellowQrcode = await QRCode.toDataURL(encryptCode, {
  errorCorrectionLevel: 'high',
  margin: 0,
  width: 182,
  color: {
    dark: '#FEC81D',
    light: '#FFFFFF'
  }
})

onMounted(() => {
  const healthCodeInfo = JSON.parse(window.localStorage.getItem('healthCodeInfo'))
  if (healthCodeInfo?.name && healthCodeInfo?.idCard) {
    info = healthCodeInfo
  } else {
    window.localStorage.removeItem('healthCodeInfo')
    info = infoList[Math.floor((Math.random() * infoList.length))]
  }
})

const setHealthCodeInfo = () => {
  const name = prompt('姓名')
  const idCard = prompt('身份证')
  console.log(name)
  console.log(idCard)
  if (name && idCard) {
    info = { name, idCard }
    window.localStorage.setItem('healthCodeInfo', JSON.stringify(info))
  }
}

const setTime = () => {
  const time = prompt('时间')
  if (time) timestamp = dayjs(time)
}
</script>

<style lang="scss" scoped>
.health-code {
  position: relative;

  .debug {
    position: absolute;
    top: 0;
    left: 30px;
    z-index: 10;
    width: 100px;
    height: 100px;
  }

  .name-container {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 1;
    width: 100%;
    height: 220px;

    .hide-icon {
      width: 100px;
      position: absolute;
      top: 25px;
      left: 385px;
      user-select: none;
    }

    .show-icon {
      width: 80px;
      position: absolute;
      top: 28px;
      left: 395px;
      user-select: none;
    }

    .name {
      position: absolute;
      top: 110px;
      left: 145px;
      font-size: 28px;
      color: #fffffd;
      user-select: none;
    }

    .id-card {
      position: absolute;
      top: 160px;
      left: 200px;
      font-size: 28px;
      color: #fffffd;
      user-select: none;
    }
  }

  .green-container {
    width: 100%;
    z-index: 999;
    background: url(./img/bg0.jpg) repeat center top / 100% auto;

    .green-text {
      height: 100px;
      margin-top: -180px;
      color: #43b668;
      font-size: 35px;
      text-align: center;
      font-weight: bold;
      line-height: 100px;
      animation-duration: 1.3s;
      animation-name: greenText;
      animation-iteration-count: infinite;
      animation-timing-function: ease-in-out;

      @keyframes greenText {
        0% {
          font-size: 35px;
        }

        50% {
          font-size: 43px;
        }

        100% {
          font-size: 35px;
        }
      }
    }

    .time {
      margin-top: -30px;
      font-size: 45px;
      font-family: "Roboto-Bold";
      font-weight: bold;
      color: #000;
      letter-spacing: 0.5px;
      user-select: none;
      text-align: center;
      position: relative;
    }

    .qrcode-container {
      margin: 15px auto 0;
      width: 405px;
      height: 405px;
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;

      .qrcode {
        width: 360px;
        height: 360px;
      }

      .logo {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 70px;
        height: 70px;
        transform: translate(-50%, -50%);
      }

      &.border {
        border: none;
        background: url(./img/border.png) center center / 100% 100%;
      }
    }

    .random-code {
      margin-top: 10px;
      font-size: 34px;
      color: #343434;
      letter-spacing: -1px;
      text-align: center;
    }
  }

  .yellow-container {
    width: 100%;
    background: url(./img/bg0.jpg) repeat center top / 100% auto;

    .reason {
      display: block;
      margin: -160px 0 0 500px;
      position: relative;
      width: 150px;
      height: 65px;
    }

    .time {
      font-size: 40px;
      font-family: "Roboto-Bold";
      font-weight: bold;
      color: #0656df;
      letter-spacing: 0.5px;
      user-select: none;
      text-align: center;
      position: relative;
    }

    .qrcode-container {
      margin: 5px auto 0;
      width: 405px;
      height: 405px;
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;

      .qrcode {
        width: 360px;
        height: 360px;
      }

      .logo {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 70px;
        height: 70px;
        transform: translate(-50%, -50%);
      }

      &.border {
        border: none;
        background: url(./img/border.png) center center / 100% 100%;
      }
    }

    .random-code {
      margin-top: -10px;
      font-size: 34px;
      color: #343434;
      letter-spacing: 1px;
      text-align: center;
    }
  }

  .check-container {
    position: relative;

    .journey {
      position: absolute;
      top: -40px;
      right: 30px;
      width: 250px;
      height: 200px;
      z-index: 10;
    }
  }

  .bg3-container {
    position: relative;

    .journey {
      position: absolute;
      top: 520px;
      left: 30px;
      width: 240px;
      height: 240px;
    }
  }
}
</style>
