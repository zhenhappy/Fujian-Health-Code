<template>
  <van-dialog title="个人信息设置" show-cancel-button :before-close="beforeClose" :show="show" teleport="body">
    <van-form>
      <van-cell-group inset>
        <van-field label-width="12rem" v-model="form.name" label="姓名" placeholder="请输入姓名" />
      </van-cell-group>
      <van-cell-group inset>
        <van-field label-width="12rem" v-model="form.idCard" label="身份证" placeholder="请输入身份证" />
      </van-cell-group>
      <van-cell-group inset>
        <van-field label-width="12rem" v-model="form.mobile" label="手机号" placeholder="请输入手机号" />
      </van-cell-group>
    </van-form>
  </van-dialog>
</template>

<script lang="ts" setup>
import { useUserStore } from '@/stores/user';
import { getRandomUser } from '@/utils/utils';
import { Form as VanForm, Field as VanField, Dialog as VanDialog, CellGroup as VanCellGroup } from 'vant';

const props = defineProps(['show']);
const emits = defineEmits(['update:show']);

const userStore = useUserStore();

let form = $ref({ name: '', idCard: '', mobile: '', isRandom: false });

const beforeClose = (action: string) =>
  new Promise((resolve) => {
    if (action === 'confirm' && form.name && form.idCard && form.mobile) {
      userStore.family = form;
    } else {
      userStore.user = getRandomUser();
    }
    emits('update:show', false);
    resolve(true);
  });
</script>

<style lang="scss" scoped></style>
