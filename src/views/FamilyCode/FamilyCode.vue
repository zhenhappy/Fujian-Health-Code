<template>
  <div class="family-code">
    <div class="my-info">
      <div class="name-block flex justify-between" v-click="() => (showSetFamily = true)">
        <div class="flex flex-col justify-center">
          <div class="name flex items-center">
            <img :src="showName ? open : close" @click.stop="showName = !showName" />
            {{
              showName
                ? family.name
                : family.name.replace(/^(.)(.*)(.)$/, ($0, $1, $2, $3) => $1 + '*'.repeat($2.length || 1) + ($2 && $3))
            }}
          </div>
          <div class="id-card">
            {{ showName ? family.idCard : family.idCard.replace(/(\d{2}).*(\d{2})/, '$1*************$2') }}
          </div>
        </div>
        <div class="family flex items-center"><img src="./img/icon-del@2x.png" />删除</div>
      </div>
      <div class="qrcode-block">
        <div class="date-time flex gap-15 justify-center" v-click="() => (showSetDateTime = true)">
          <span>{{ dayjs(timestamp).format('YYYY-MM-DD') }}</span>
          <span>{{ dayjs(timestamp).format('HH:mm:ss') }}</span>
        </div>
        <div class="qrcode-wrap">
          <div class="qrcode">
            <img class="code" :src="qrcode" />
            <img class="logo" src="./img/logo21@2x.png" />
          </div>
          <div class="border">
            <div class="bg"></div>
            <div class="animation"></div>
          </div>
        </div>
        <div class="status">绿码</div>
      </div>
    </div>
    <div class="nucleic-vaccination">
      <router-link class="nucleic" to="/report">
        <img class="bg" src="@/assets/img/nucleic-24h.png" />
        <div class="title">阴性</div>
        <div class="desc">核酸检测</div>
      </router-link>
      <div class="vaccination">
        <img class="bg" src="@/assets/img/vaccination-done.png" />
        <div class="title">已打加强针</div>
        <div class="desc">疫苗接种</div>
      </div>
    </div>
    <div class="service-con">
      <div class="service-item">
        <img src="./img/icon-re-appear@2x.png" />
        <span>信息重新申报</span>
      </div>
      <div class="service-item">
        <img src="./img/menu-bcjkm2.png" />
        <span>下载福码爱心卡</span>
      </div>
    </div>
    <SetFamily v-model:show="showSetFamily" />
    <SetDateTime v-model:show="showSetDateTime" v-model:datetime="timestamp" />
  </div>
</template>

<script lang="ts" setup>
import dayjs from 'dayjs';
import open from '@/assets/img/open.png';
import close from '@/assets/img/close.png';
import { onMounted, onUnmounted } from 'vue';
import { useUserStore } from '@/stores/user';
import { getRandomQrcode } from '@/utils/utils';
import SetFamily from '@/components/SetFamily.vue';
import SetDateTime from '@/components/SetDateTime.vue';

const userStore = useUserStore();

let timestamp = $ref(dayjs());
let showName = $ref(false);
let showSetFamily = $ref(false);
let showSetDateTime = $ref(false);
let qrcode = await getRandomQrcode();

let family = $computed(() => userStore.family);

onMounted(() => {
  const time = setInterval(() => {
    timestamp = timestamp.add(1, 'second');
  }, 1000);

  onUnmounted(() => {
    clearInterval(time);
  });
});
</script>

<style lang="scss" scoped>
.family-code {
  padding-top: 40px;
  padding-top: calc(40px + constant(safe-area-inset-top));
  padding-top: calc(40px + env(safe-area-inset-top));
  padding-bottom: 30px;
  overflow: hidden;
  min-height: 100vh;
  background: rgb(238, 240, 245) linear-gradient(0deg, rgba(211, 243, 224, 0) 1%, #d3f3e0);

  .my-info {
    position: relative;
    margin: 20px auto 0;
    padding-bottom: 32px;
    width: 340px;
    border-radius: 20px;
    background: #ffffff;
    box-shadow: rgba(25, 24, 71, 0.12) 0 2px 24px 0;

    .name-block {
      height: 73px;
      margin: 0 22px;
      border-bottom: 0.5px dashed #939aa0;

      .name {
        color: #1d1f24;
        font-size: 24px;
        font-weight: 500;
        font-family: PingFangSC-Medium;

        img {
          width: 20px;
          height: 20px;
          margin-right: 6px;
        }
      }

      .id-card {
        color: #62667a;
        font-size: 16px;
        font-weight: 700;
        margin-top: 2.5px;
        font-family: PingFangSC-Regular;
      }

      .family {
        color: #3858e6;
        font-size: 16px;
        font-weight: bolder;
        font-family: PingFangSC-Regular;

        img {
          width: 20px;
          height: 20px;
          margin-right: 6px;
        }
      }
    }

    .qrcode-block {
      .date-time {
        color: #1d1f24;
        font-size: 24px;
        font-weight: 700;
        margin: 20px 0 12px;
      }

      .qrcode-wrap {
        position: relative;
        padding-top: 8px;

        .qrcode {
          position: relative;
          width: 200px;
          height: 200px;
          margin: 0 auto;
          z-index: 3;

          .logo {
            position: absolute;
            top: 50%;
            left: 50%;
            width: 40px;
            height: 40px;
            transform: translate(-50%, -50%);
          }
        }

        .border {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 216px;
          height: 216px;
          overflow: hidden;
          border-radius: 5px;
          background-image: linear-gradient(115deg, #f1c06f, #de8911);

          .bg {
            position: absolute;
            top: 50%;
            left: 50%;
            z-index: 2;
            width: 208px;
            height: 208px;
            border-radius: 4px;
            transform: translate(-50%, -50%);
            background-color: rgb(255, 255, 255);
          }

          .animation {
            width: 200%;
            height: 100%;
            z-index: 1;
            background-image: linear-gradient(
              115deg,
              rgba(255, 255, 255, 0) 40%,
              rgb(255, 231, 25) 50%,
              rgba(255, 255, 255, 0) 70%
            );
            background-size: 50% 100%;
            position: absolute;
            top: 0;
            left: 0;
            animation: start-pen-frames 0.75s linear infinite;

            @keyframes start-pen-frames {
              to {
                transform: translateX(-50%);
              }
            }
          }
        }
      }

      .status {
        color: #2ba566;
        font-size: 20px;
        margin-top: 17px;
        text-align: center;
        font-weight: bolder;
      }

      .scan {
        display: block;
        margin: 16px auto;
        width: 220px;
        height: 50px;
        color: #ffffff;
        filter: blur(0);
        font-size: 20px;
        font-weight: 600;
        line-height: 50px;
        text-align: center;
        border-radius: 32px;
        border: 0.5px solid #3a5eff;
        background: linear-gradient(-21deg, #395bf5, #5c7cff);
        box-shadow: rgba(44, 71, 190, 0.3) 4px 6px 16px 0, rgba(44, 71, 190, 0.6) -3px -3px 4px 0 inset;
      }
    }
  }

  .nucleic-vaccination {
    display: flex;
    padding: 0 18px;
    margin-top: 18px;
    justify-content: space-between;

    .nucleic,
    .vaccination {
      position: relative;
      width: 163.5px;
      height: 104px;
      border-radius: 20px;
      box-shadow: rgba(13, 25, 79, 0.1) 0 0 32px 0;

      .bg {
        position: absolute;
        top: 0;
        left: 50%;
        width: 100%;
        height: 100%;
        transform: translateX(-50%);
        z-index: 0;
      }

      .title {
        position: relative;
        left: 20px;
        height: 50%;
        display: flex;
        font-size: 21px;
        align-items: center;
        color: #27282e;
        font-weight: 600;
      }

      .desc {
        position: relative;
        left: 20px;
        height: 50%;
        display: flex;
        align-items: center;
        color: #525666;
        font-weight: 600;
      }
    }
  }

  .service-con {
    width: 340px;
    padding: 0 18px;
    margin: 18px auto 0;
    background: #ffffff;
    border-radius: 20px;
    box-shadow: rgba(0, 13, 69, 0.1) 0 0.8571rem 2.2857rem 0;

    .service-item {
      height: 80px;
      display: flex;
      align-items: center;

      img {
        width: 34px;
        height: 34px;
      }

      span {
        color: #1d1f24;
        padding-left: 16px;
        font-size: 22px;
        font-weight: bold;
        font-family: PingFangSC-Bold;
      }

      + .service-item {
        border-top: 0.5px solid rgba(29, 31, 36, 0.1);
      }
    }
  }
}
</style>
