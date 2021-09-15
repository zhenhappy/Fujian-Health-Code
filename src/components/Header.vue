<template>
  <div class="header">
    <div class="wrap" v-debug>
      <van-icon
        class="back"
        name="arrow-left"
        v-if="route.path !== '/' && route.path !== '/code'"
        @click.stop="router.back()"
      />
      <div class="title">{{ title }}</div>
      <img class="close" src="@/assets/img/close.svg" @click.stop="close" />
      <div class="dot" v-if="!isStandalone()"></div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { Icon as VanIcon } from 'vant';
import { isStandalone } from '@/utils/utils';
import { useTitleStore } from '@/stores/title';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();

const titleStore = useTitleStore();
let title = $computed(() => titleStore.title);

const close = () => {
  console.log(`isStandalone: ${isStandalone()}`)
  if (isStandalone()) {
    window.close();
  } else {
    // 触发安装提示展现
    window.savedPrompt.prompt();
    // 用户行为判断
    window.savedPrompt.userChoice.then(function (result) {
      if (result.outcome === 'accept') {
        // 用户将站点添加到桌面
      } else {
        // 用户取消操作
      }
    });
  }
};
</script>

<style lang="scss" scoped>
.header {
  height: 40px;
  height: calc(40px + constant(safe-area-inset-top));
  height: calc(40px + env(safe-area-inset-top));
  padding-top: 0px;
  padding-top: calc(0px + constant(safe-area-inset-top));
  padding-top: calc(0px + env(safe-area-inset-top));
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 9999;
  background: #ffffff;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);

  .wrap {
    position: relative;
    width: 100%;
    height: 40px;

    .back {
      position: absolute;
      top: 50%;
      left: 15px;
      transform: translateY(-50%);
      font-size: 18px;
    }

    .title {
      position: absolute;
      top: 0;
      left: 50%;
      transform: translate(-50%);
      font-size: 18px;
      height: 40px;
      font-weight: 500;
      line-height: 40px;
    }

    .close {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      right: 10px;
      width: 72px;
      height: 27px;
    }

    .dot {
      position: absolute;
      top: 7px;
      right: 47px;
      width: 6px;
      height: 6px;
      background: red;
      border-radius: 50%;
    }
  }
}
</style>
