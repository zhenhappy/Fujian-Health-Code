<template>
  <div class="zhangtie-code">
    <div class="address-info">
      <div class="flex justify-between">
        <div class="name" v-click="() => (showSetAddress = true)">{{ address.name }}</div>
        <div class="flex pt-5">
          <div class="status"><img src="./img/success.png" />登记成功</div>
        </div>
      </div>
      <div class="mt-16">
        <div class="datetime" v-click="() => (showSetDateTime = true)">
          <img src="./img/datetime.png" />
          <div class="flex-1">{{ time.format('YYYY-MM-DD HH:mm:ss') }}</div>
        </div>
        <div class="address" v-click="() => (showSetAddress = true)">
          <img src="./img/place_address.png" />
          <div class="flex-1">{{ address.address }}</div>
        </div>
      </div>
    </div>
    <div class="my-info">
      <div class="name-block flex flex-col py-10 px-20" v-click="() => (showSetUser = true)">
        <div class="name">
          {{ user.name.replace(/^(.)(.*)(.)$/, ($0, $1, $2, $3) => $1 + '*'.repeat($2.length || 1) + ($2 && $3)) }}
        </div>
        <div class="id-card">{{ user.idCard.replace(/(\d{2}).*(\d{2})/, '$1*************$2') }}</div>
      </div>
      <div class="status-block flex flex-col items-center py-24 px-20">
        <img src="./img/icon_00.png" />绿码：健康状态为低风险
      </div>
      <router-link class="xingceng-code" to="/xcode">
        <img class="bg" src="./img/travel-card@2x.png" />
        <div class="text">
          <div>
            点击查询行程卡
            <img src="./img/icon-arrow-right@2x.png" />
          </div>
          <div>查询本人在疫情期间7天内到访地信息</div>
        </div>
      </router-link>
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
    <SetUser v-model:show="showSetUser" />
    <SetAddress v-model:show="showSetAddress" />
    <SetDateTime v-model:show="showSetDateTime" v-model:datetime="time" />
  </div>
</template>

<script lang="ts" setup>
import dayjs from 'dayjs';
import { useUserStore } from '@/stores/user';
import SetUser from '@/components/SetUser.vue';
import SetAddress from '@/components/SetAddress.vue';
import SetDateTime from '@/components/SetDateTime.vue';

const userStore = useUserStore();

let time = $ref(dayjs());
let showSetUser = $ref(false);
let showSetAddress = $ref(false);
let showSetDateTime = $ref(false);

let user = $computed(() => userStore.user);
let address = $computed(() => userStore.address);
</script>

<style lang="scss" scoped>
.zhangtie-code {
  padding-top: 60px;
  padding-top: calc(60px + constant(safe-area-inset-top));
  padding-top: calc(60px + env(safe-area-inset-top));
  padding-right: 20px;
  padding-left: 20px;
  padding-bottom: 20px;
  min-height: 100vh;
  font-weight: 400;
  color: rgb(82, 86, 102);
  font-family: PingFangSC-Regular;
  background: linear-gradient(#d0e9fe 0%, #eef0f5 256px);

  .address-info {
    padding: 20px;
    border-radius: 20px;
    background: #ffffff;
    box-shadow: rgba(0, 13, 69, 0.1) 0 12px 32px 0;

    .name {
      width: 210px;
      font-size: 22px;
      font-weight: 500;
      line-height: 31px;
      color: rgb(39, 40, 46);
      font-family: PingFangSC-Medium;
    }

    .status {
      height: 20px;
      display: flex;
      flex-shrink: 0;
      flex-basis: 76px;
      align-items: center;
      justify-content: center;
      color: #2ba566;
      padding: 0 6px;
      font-size: 12px;
      line-height: 12px;
      border-radius: 2px;
      background: #dbf9ea;
      letter-spacing: -0.5px;
      border: 0.5px solid #88eabc;

      img {
        width: 12px;
        height: 12px;
        margin-right: 4px;
      }
    }

    .datetime {
      display: flex;
      align-items: center;

      img {
        width: 16px;
        height: 16px;
        margin-right: 10px;
      }
    }

    .address {
      display: flex;
      margin-top: 8px;
      letter-spacing: -1px;
      justify-content: space-between;

      img {
        width: 16px;
        height: 22.5px;
        margin-right: 10px;
        object-fit: contain;
      }
    }
  }

  .my-info {
    display: flex;
    margin: 20px 0 0;
    overflow: hidden;
    padding-top: 9px;
    position: relative;
    background: #ffffff;
    border-radius: 20px;
    flex-direction: column;

    .name-block {
      .name {
        display: block;
        color: #27282e;
        font-size: 22px;
        line-height: 31px;
        font-weight: 500;
        font-family: PingFangSC-Medium;
      }

      .id-card {
        color: #525666;
        margin-top: 4px;
        font-size: 16px;
        line-height: 19px;
        font-family: Helvetica;
      }
    }

    .status-block {
      color: #57ac6c;
      font-size: 22px;
      font-weight: 600;
      line-height: 31px;
      font-family: PingFangSC-Semibold;

      img {
        width: 100px;
        height: 100px;
        margin-bottom: 20px;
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
}

:deep(.van-popup) {
  .select-address {
    max-height: 80vh;

    .van-list {
      height: 70vh;
      overflow-y: auto;
    }
  }
}
</style>
