<template>
  <div class="health-code">
    <img class="banner" src="./img/bg2@2x.png" />
    <div class="my-info">
      <div class="name-block flex justify-between" v-click="() => (showSetUser = true)">
        <div class="flex flex-col justify-center">
          <div class="name flex items-center">
            <img :src="showName ? open : close" @click.stop="showName = !showName" />
            {{
              showName
                ? user.name
                : user.name.replace(/^(.)(.*)(.)$/, ($0, $1, $2, $3) => $1 + '*'.repeat($2.length || 1) + ($2 && $3))
            }}
          </div>
          <div class="id-card">
            {{ showName ? user.idCard : user.idCard.replace(/(\d{2}).*(\d{2})/, '$1*************$2') }}
          </div>
        </div>
        <router-link class="family flex items-center" to="fcode">
          <img src="./img/family-btn@2x.png" />亲友亮码
        </router-link>
      </div>
      <div class="qrcode-block">
        <div class="date-time" v-click="() => (showSetDateTime = true)">
          <span class="mr-15">{{ dayjs(timestamp).format('YYYY-MM-DD') }}</span>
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
          <div class="side-tabs">
            <div class="tabs-item" :class="{ active: tab === 1 }" @click.stop="tab = 1">
              <img :src="tab === 1 ? QR_ON : QR_OFF" />
              <span>亮码</span>
            </div>
            <div class="tabs-item" :class="{ active: tab === 2 }" @click.stop="tab = 2">
              <img :src="tab === 2 ? CAM_ON : CAM_OFF" />
              <span>人像</span>
            </div>
          </div>
        </div>
        <div class="status">绿码</div>
        <router-link class="scan" to="/ztcode">扫一扫</router-link>
      </div>
      <!--      <router-link class="xingceng-code" to="/xcode">-->
      <!--        <img class="bg" src="./img/travel-card@2x.png" />-->
      <!--        <div class="triangle right"></div>-->
      <!--        <div class="triangle left"></div>-->
      <!--        <div class="text">-->
      <!--          <div>-->
      <!--            点击查询行程卡-->
      <!--            <img src="./img/icon-arrow-right@2x.png" />-->
      <!--          </div>-->
      <!--          <div>查询本人在疫情期间7天内到访地信息</div>-->
      <!--        </div>-->
      <!--      </router-link>-->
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
        <img src="./img/menu-phone.png" />
        <span>有异常要打电话</span>
      </div>
      <div class="service-item" @click.stop="showSetUser = true">
        <img src="./img/menu-grxxsz.png" />
        <span>个人信息设置</span>
      </div>
      <div class="service-item">
        <img src="./img/menu-grjkxxbb.png" />
        <span>个人健康信息报备</span>
      </div>
      <div class="service-item">
        <img src="./img/menu-gljtcyjkm.png" />
        <span>添加和删除亲友健康码</span>
      </div>
      <div class="service-item">
        <img src="./img/menu-yw.png" />
        <span>有疑问想得到回答</span>
      </div>
      <div class="service-item">
        <img src="./img/menu-bcjkm2.png" />
        <span>下载福码爱心卡</span>
      </div>
      <div class="service-item">
        <img src="./img/menu-slztm.png" />
        <span>管理张贴码</span>
      </div>
      <div class="service-item">
        <img src="./img/menu-bcdzm.png" />
        <span>添加健康码到桌面</span>
      </div>
    </div>
    <div class="service-con">
      <a
        class="service-item"
        :href="`${
          isIOS()
            ? 'iosamap://poi?sourceApplication=health-code&name=核酸检测'
            : 'amapuri://poi?sourceApplication=health-code&keywords=核酸检测'
        }`"
      >
        <img src="./img/menu-hsjcdt.png" />
        <span>核酸检测地图</span>
      </a>
      <div class="service-item">
        <img src="./img/menu-ymjzyy.png" />
        <span>疫苗接种预约</span>
      </div>
      <div class="service-item">
        <img src="./img/menu-ymjzdt.png" />
        <span>疫苗接种地图</span>
      </div>
      <div class="service-item">
        <img src="./img/menu-yldzpz.png" />
        <span>医保电子凭证</span>
      </div>
    </div>
    <div class="info">
      <div class="title">信息说明</div>
      <div class="info-item">
        <span>数据来源：</span>
        <span>全国一体化政务服务平台和福建省相关部门</span>
      </div>
      <div class="info-item">
        <span>注意事项：</span>
        <span>使用健康码时不要离开本页面且需本人操作确认</span>
      </div>
      <div class="info-item mb-26">
        <span>使用范围：</span>
        <span>依托全国一体化政务服务平台，实现跨省（区、市）数据共享和互通互认</span>
      </div>
      <div class="info-item !pt-0">
        <span>客服电话：</span>
        <span>400-666-1331（7x24小时）</span>
      </div>
      <div class="info-item">
        <span>主办机构：</span>
        <span>福建省数字办 卫健委 医保局</span>
      </div>
      <div class="info-item">
        <span>承办机构：</span>
        <span>福建省大数据集团有限公司</span>
      </div>
    </div>
    <SetUser v-model:show="showSetUser" />
    <SetDateTime v-model:show="showSetDateTime" v-model:datetime="timestamp" />
  </div>
</template>

<script lang="ts" setup>
import dayjs from 'dayjs';
import QR_ON from './img/QR_ON.svg';
import QR_OFF from './img/QR_OFF.svg';
import CAM_ON from './img/CAM_ON.svg';
import CAM_OFF from './img/CAM_OFF.svg';
import { isIOS } from '@/utils/utils';
import open from '@/assets/img/open.png';
import close from '@/assets/img/close.png';
import { onMounted, onUnmounted } from 'vue';
import SetUser from '@/components/SetUser.vue';
import SetDateTime from '@/components/SetDateTime.vue';

import { useUserStore } from '@/stores/user';
import { getRandomQrcode } from '@/utils/utils';

const userStore = useUserStore();

let tab = $ref(1);
let timestamp = $ref(dayjs());
let showName = $ref(false);
let qrcode = await getRandomQrcode();
let showSetUser = $ref(false);
let showSetDateTime = $ref(false);

let user = $computed(() => userStore.user);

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
.health-code {
  overflow: hidden;
  min-height: 100vh;
  background: #eef0f5;
  color: rgb(82, 86, 102);
  padding-top: 0px;
  padding-top: calc(0px + constant(safe-area-inset-top));
  padding-top: calc(0px + env(safe-area-inset-top));

  .banner {
    position: absolute;
    top: 0px;
    top: calc(0px + constant(safe-area-inset-top));
    top: calc(0px + env(safe-area-inset-top));
    left: 50%;
    width: 100%;
    z-index: 0;
    transform: translateX(-50%);
  }

  .my-info {
    position: relative;
    margin: 115px auto 0;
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
      position: relative;
      overflow: hidden;

      .date-time {
        position: absolute;
        top: 20px;
        left: 52px;
        color: #1d1f24;
        font-size: 24px;
        font-weight: 700;
      }

      .qrcode-wrap {
        margin-top: 68px;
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

        .side-tabs {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(114px, -50%);

          .tabs-item {
            width: 43px;
            height: 64px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            color: #62667a;

            &:first-child {
              background: url(./img/TAB_UP_OFF.svg) no-repeat center center / 100% 100%;
            }

            &:last-child {
              background: url(./img/TAB_DOWN_OFF.svg) no-repeat center center / 100% 100%;
            }

            img {
              width: 20px;
              height: 20px;
            }

            &.active {
              color: #3858e6;

              &:first-child {
                background: url(./img/TAB_UP_ON.svg) no-repeat center center / 100% 100%;
              }

              &:last-child {
                background: url(./img/TAB_DOWN_ON.svg) no-repeat center center / 100% 100%;
              }
            }

            :last-child {
              margin-top: 4px;
              font-size: 14px;
              font-family: PingFangSC-Regular;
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

    .xingceng-code {
      position: relative;
      width: 303px;
      height: 85px;
      display: flex;
      align-items: center;
      margin: 0 auto;
      border-top: 0.5px dashed rgb(147, 154, 160, 0.3);

      .bg {
        position: absolute;
        bottom: 0;
        right: -19px;
        width: 81.5px;
        height: 72.5px;
      }

      .triangle {
        top: -5.5px;
        width: 0;
        height: 2px;
        position: absolute;
        border-top: 5.5px solid transparent;
        border-bottom: 5.5px solid transparent;

        &.right {
          left: -19px;
          border-left: 10px solid #e1e3eb;
        }

        &.left {
          right: -19px;
          border-right: 10px solid #e1e3eb;
        }
      }

      .text {
        :first-child {
          display: flex;
          align-items: center;
          font-size: 20px;
          font-weight: bold;
          font-family: PingFangSC-Bold;

          img {
            width: 16px;
            height: 16px;
            margin-left: 2px;
          }
        }

        :last-child {
          font-size: 16px;
          font-family: PingFangSC-Regular;
        }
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

  .info {
    margin-top: 48px;
    margin-bottom: 56px;

    .title {
      color: #27282e;
      font-size: 18px;
      text-align: center;
      font-family: PingFangSC-Medium;
    }

    .info-item {
      display: flex;
      color: #62667a;
      font-size: 16px;
      padding: 11px 18px 0;

      :first-child {
        flex-shrink: 0;
      }

      :last-child {
      }
    }
  }
}
</style>
