<template>
  <div class="xc-code">
    <img class="bg" src="./img/bg.png" />
    <div class="div-main">
      <div class="top-green"></div>
      <div class="hidden-tel" v-click="userStore.setMobile">{{ mobile }}的动态行程卡</div>
      <div class="update" v-click="setTime">更新于：{{ time.format('YYYY.MM.DD HH:mm:ss') }}</div>
      <img class="arrow" src="./img/gif-green.gif" />
      <div class="bott">您于前7天内到达或途径：<strong>福建省厦门市</strong></div>
    </div>
    <div class="tip">
      结果包含您在前7天内到访的国家(地区)与停留4小时以上的国内城市<br /><br />
      色卡仅对到访地作提醒，不关联健康状况
    </div>
    <div class="foot-box">
      <footer class="footer-comp">
        <div>
          <p class="title">————————— 本服务联合提供 —————————</p>
        </div>
        <div class="caict">
          <img src="./img/caict1.png" class="caict1" />
          <img src="./img/caict2.png" class="caict2" />
          <img src="./img/caict3.png" class="caict3" />
          <img src="./img/caict4.png" class="caict4" />
          <img src="./img/caict5.png" class="caict5" />
        </div>
        <div class="tel">
          <a>客服热线：</a>
          <a href="tel:10000">10000</a>
          <a>/</a>
          <a href="tel:10086"> 10086</a>
          <a> / </a>
          <a href="tel:10010">10010</a>
          <a>/</a>
          <a href="tel:10099"> 10099</a>
        </div>
      </footer>
    </div>
    <div class="footer">
      <div class="left">
        <div class="title">一证通查来了！</div>
        <div class="desc">立即点击进入</div>
      </div>
      <div class="right">
        <div class="title">全国移动电话卡“⼀证通查”</div>
        <div class="desc">防范诈骗，保护你我</div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import dayjs from 'dayjs';
import { useUserStore } from '@/stores/user';

const userStore = useUserStore();

let time = $ref(dayjs());

let user = $computed(() => userStore.user);
let mobile = $computed(() => user?.mobile.replace(/^(\d{3})\d{4}(\d+)/, '$1****$2'));

const setTime = () => {
  const timeInput = prompt('时间');
  if (timeInput) time = dayjs(timeInput);
};
</script>

<style lang="scss" scoped>
.xc-code {
  position: relative;
  min-height: 100vh;
  background: #2ba56a;
  padding-top: 150px;
  font-family: Avenir, Helvetica, Arial, sans-serif;
  padding-top: calc(150px + constant(safe-area-inset-top));
  padding-top: calc(150px + env(safe-area-inset-top));
  padding-bottom: 60px;

  .bg {
    position: absolute;
    top: 40px;
    top: calc(40px + constant(safe-area-inset-top));
    top: calc(40px + env(safe-area-inset-top));
    left: 50%;
    z-index: 0;
    transform: translateX(-50%);
  }

  .div-main {
    width: 320px;
    margin: 0 auto 0 auto;
    background-color: #fff;
    border-radius: 12px;
    box-shadow: 0 0 12px 0 #dedede;

    .top-green {
      width: 100%;
      height: 34px;
      background: url(./img/top-green.png) no-repeat center center / 100% 100%;
    }

    .hidden-tel {
      color: #46464c;
      font-size: 16px;
      font-weight: 700;
      padding: 17px 0 12px;
      line-height: 1.2;
      text-align: center;
      letter-spacing: -0.5px;
    }

    .update {
      font-size: 18px;
      color: #94949e;
      font-weight: bold;
      text-align: center;
      letter-spacing: -0.6px;
    }

    .arrow {
      display: block;
      margin: 0 auto;
      //transform-origin: center;
      //animation: zoomOut 3s linear infinite;

      @keyframes zoomOut {
        0% {
          transform: translateX(-50%) scale(1);
        }
        25% {
          transform: translateX(-50%) scale(0.8);
        }
        50% {
          transform: translateX(-50%) scale(1);
        }
        75% {
          transform: translateX(-50%) scale(0.8);
        }
      }
    }

    .bott {
      width: 290px;
      margin: 18px auto 0;
      color: #94949e;
      padding-bottom: 10px;
      padding-top: 8px;
      font-size: 16px;
      font-weight: 600;
      border-top: 1px solid #e4e4e4;

      strong {
        color: #46464c;
        font-family: PingFangSC-Medium;
      }
    }
  }

  .tip {
    margin-top: 16px;
    font-size: 10px;
    line-height: 12px;
    text-align: center;
    color: #ffffff;
  }

  .footer-comp {
    padding: 17.5px 0;
    font-size: 15px;
    line-height: 15px;
    text-align: center;
    color: #94949e;

    .title {
      font-size: 12px;
      color: #ffffff;
    }

    .caict {
      margin-top: 7.5px;
      display: flex;
      flex-shrink: 0;
      flex-direction: row;
      justify-content: center;

      img {
        object-fit: cover;
      }

      .caict1 {
        width: 77px;
        height: 14px;
        margin-top: 0.75px;
      }

      .caict2 {
        width: 50px;
        height: 15px;
        margin-left: 9.25px;
      }

      .caict3 {
        width: 60px;
        height: 17px;
        margin-left: 9.25px;
      }

      .caict4 {
        width: 59px;
        height: 16.5px;
        margin-left: 9.25px;
      }

      .caict5 {
        width: 65px;
        height: 17px;
        margin-left: 7.5px;
      }
    }

    .tel {
      padding-top: 7.5px;
      font-size: 12px;
      color: #ffffff;
    }
  }

  .bott-info {
    margin-top: 9px;
    width: 100%;
  }

  .footer {
    position: fixed;
    left: 50%;
    bottom: 0;
    width: 100%;
    height: 65px;
    padding: 10px 28px 10px;
    transform: translateX(-50%);
    background: rgb(248, 248, 248);
    display: flex;
    align-items: center;
    justify-content: center;

    .left {
      width: 150px;
      height: 54px;
      display: flex;
      flex-direction: column;
      justify-content: center;

      .title {
        color: #444444;
        font-size: 14px;
        font-weight: bold;
      }

      .desc {
        font-size: 10px;
      }
    }

    .right {
      width: 180px;
      height: 50px;
      color: #ffffff;
      padding-top: 7px;
      cursor: pointer;
      text-align: center;
      background: #000000;
      border-radius: 5px;

      .title {
        font-size: 13px;
        letter-spacing: -1px;
        font-weight: bold;
      }

      .desc {
        font-size: 10px;
      }
    }
  }
}
</style>
