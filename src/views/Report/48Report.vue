<template>
  <div class="report">
    <div class="my-info">
      <div class="info">
        <div class="status">48小时核酸采样记录</div>
        <div class="name-block flex flex-col justify-between" v-click="() => (showSetUser = true)">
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
      </div>
    </div>
    <div class="records">
      <div class="record-list">
        <div class="list" v-click="() => (showSetUser = true)">
          <span class="title">姓名</span>
          <span class="desc">
            {{ user.name.replace(/^(.)(.*)(.)$/, ($0, $1, $2, $3) => $1 + '*'.repeat($2.length || 1) + ($2 && $3)) }}
          </span>
        </div>
        <div class="list" v-click="() => (showSetDateTime1 = true)">
          <span class="title">采样时间</span>
          <span class="desc">{{ time1.format('YYYY-MM-DD HH:mm:ss') }}</span>
        </div>
        <div class="list" v-click="setAddress">
          <span class="title">采样点</span>
          <span class="desc">{{ address }}</span>
        </div>
      </div>
    </div>
    <div class="service-info">
      <div class="title">服务说明：</div>
      <div class="desc">
        <div>1.本服务支持查询福建省内48小时内核酸采样记录</div>
      </div>
    </div>
    <SetUser v-model:show="showSetUser" />
    <SetDateTime v-model:show="showSetDateTime1" v-model:datetime="time1" />
    <SetDateTime v-model:show="showSetDateTime2" v-model:datetime="time2" />
  </div>
</template>

<script lang="ts" setup>
import dayjs from 'dayjs';
import open from '@/assets/img/open.png';
import close from '@/assets/img/close.png';
import { useUserStore } from '@/stores/user';
import SetUser from '@/components/SetUser.vue';
import SetDateTime from '@/components/SetDateTime.vue';

const userStore = useUserStore();

let showName = $ref(false);
let showSetUser = $ref(false);
let showSetDateTime1 = $ref(false);
let showSetDateTime2 = $ref(false);

let user = $computed(() => userStore.user);

let time1 = $ref(dayjs().subtract(10, 'h'));
let time2 = $ref(dayjs().subtract(5, 'h'));
let address = $ref('软件园二期篮球场');

const setAddress = () => {
  const addressInput = prompt('采样点');
  if (addressInput) address = addressInput;
};
</script>

<style lang="scss" scoped>
.report {
  padding-top: 40px;
  padding-top: calc(40px + constant(safe-area-inset-top));
  padding-top: calc(40px + env(safe-area-inset-top));
  min-height: 100vh;
  background: #eef0f5;

  .my-info {
    overflow: hidden;
    position: relative;
    background: rgba(255, 255, 255, 1)
      linear-gradient(0deg, rgba(235, 237, 243, 0) 0%, rgb(242, 246, 250) 16%, rgb(223, 240, 255) 81%);

    .info {
      padding: 34px 0 28px 18px;

      .status {
        font-size: 24px;
        font-weight: 500;
        padding: 10px 18px;
        line-height: 33.5px;
        color: rgb(38, 40, 46);
        font-family: PingFangSC-Medium;
      }

      .name-block {
        .name {
          color: #1d1f24;
          font-size: 24px;
          font-weight: 500;
          padding: 10px 0 2px 18px;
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
          padding: 0 0 10px 18px;
        }
      }
    }
  }

  .records {
    padding-bottom: 18px;

    .record-list {
      margin-top: 18px;
      background: #ffffff;
      padding-bottom: 18px;

      .list {
        margin: 0 16px;
        padding: 12px 0;
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        box-shadow: inset 0 -0.484375px 0 0 rgba(29, 31, 36, 0.2);

        &.status {
          align-items: center;
          justify-content: flex-start;

          img {
            width: 32px;
            height: 32px;
            margin-right: 16px;
          }
        }

        .title {
          color: #525666;
          font-size: 18px;
        }

        .desc {
          max-width: 60%;
          color: #27282e;
          font-size: 18px;
          text-align: right;
        }
      }
    }
  }

  .service-info {
    padding: 0 16px 20px;

    .title {
      font-size: 20px;
      margin-bottom: 10px;
      color: #27282e;
    }

    .desc {
      font-size: 16px;
      color: #62667a;
    }
  }
}
</style>
