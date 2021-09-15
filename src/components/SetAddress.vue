<template>
  <van-popup position="bottom" @close="search = ''" safe-area-inset-bottom :show="show" :close-on-click-overlay="false">
    <div class="select-address">
      <van-search show-action v-model="search" @cancel="$emit('update:show', false)" placeholder="请输入搜索关键词" />
      <van-list>
        <van-cell
          title="添加一个地址"
          @click.stop="
            (form = { shortName: '', name: '', address: '' }), $emit('update:show', false), (showCustomAddress = true)
          "
        >
          <template #right-icon>
            <van-icon name="plus" />
          </template>
        </van-cell>
        <van-cell title="清空自定义地址" @click.stop="clearAddresslist">
          <template #right-icon>
            <van-icon name="delete-o" />
          </template>
        </van-cell>
        <van-cell title="随机选取地址" @click.stop="setRandomAddress">
          <template #right-icon>
            <van-icon name="replay" />
          </template>
        </van-cell>
        <van-cell
          :label="addr.address"
          :title="addr.shortName"
          @click.stop="setAddress(addr)"
          v-for="addr in [...defaultAddressList, ...addressList].filter((a) => `${a.name}${a.address}${a.shortName}`.includes(search))"
        >
          <template #right-icon>
            <van-icon name="success" v-if="address.name === addr.name" />
          </template>
        </van-cell>
      </van-list>
    </div>
  </van-popup>
  <van-dialog title="添加地址" show-cancel-button :before-close="beforeClose" v-model:show="showCustomAddress">
    <van-form>
      <van-cell-group inset>
        <van-field label-width="10rem" v-model="form.shortName" label="简称" placeholder="请输入地址简称" />
      </van-cell-group>
      <van-cell-group inset>
        <van-field label-width="10rem" v-model="form.name" label="名称" placeholder="请输入地址名称" />
      </van-cell-group>
      <van-cell-group inset>
        <van-field label-width="10rem" v-model="form.address" label="详情" placeholder="请输入地址详情" />
      </van-cell-group>
    </van-form>
  </van-dialog>
</template>

<script lang="ts" setup>
import {
  Cell as VanCell,
  Icon as VanIcon,
  List as VanList,
  Form as VanForm,
  Popup as VanPopup,
  Field as VanField,
  Dialog as VanDialog,
  Search as VanSearch,
  CellGroup as VanCellGroup,
} from 'vant';
import { useUserStore } from '@/stores/user';
import { getRandomAddress } from '@/utils/utils';
import defaultAddressList from '@/config/addressList';

const props = defineProps(['show']);
const emits = defineEmits(['update:show']);

const userStore = useUserStore();

let user = $computed(() => userStore.user);
let address = $computed(() => userStore.address);
let addressList = $computed(() => userStore.addressList);

let search = $ref('');
let showCustomAddress = $ref(false);
let form = $ref({ shortName: '', name: '', address: '' });

const beforeClose = (action: string) => new Promise((resolve) => {
  if (action === 'confirm' && form.name && form.address) {
    if (!form.shortName) form.shortName = form.name
    userStore.address = form;
    userStore.addressList.push(form);
  }
  resolve(true);
});

const setAddress = (addr: IAddress) => {
  userStore.address = addr;
  emits('update:show', false);
};

const clearAddresslist = () => {
  userStore.addressList = [];
  userStore.address = getRandomAddress();
  emits('update:show', false);
};

const setRandomAddress = () => {
  userStore.address = getRandomAddress();
  emits('update:show', false);
};
</script>

<style lang="scss" scoped></style>
