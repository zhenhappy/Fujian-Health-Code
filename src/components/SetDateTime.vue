<template>
  <van-popup position="bottom" safe-area-inset-bottom :show="show" :close-on-click-overlay="false" @open="open">
    <van-date-picker
      title="选择日期"
      v-if="isDate"
      v-model="currentDate"
      confirm-button-text="时间"
      @confirm="isDate = false"
      @cancel="$emit('update:show', false)"
      :columns-type="['year', 'month', 'day']"
    />
    <van-time-picker
      v-else
      title="选择时间"
      v-model="currentTime"
      @confirm="setDateTime"
      cancel-button-text="日期"
      @cancel="isDate = true"
      :columns-type="['hour', 'minute', 'second']"
    />
  </van-popup>
</template>

<script lang="ts" setup>
import dayjs from 'dayjs';
import { Popup as VanPopup, DatePicker as VanDatePicker, TimePicker as VanTimePicker } from 'vant';

const props = defineProps(['show', 'datetime']);
const emits = defineEmits(['update:show', 'update:datetime']);

let isDate = $ref(true);
let currentDate = $ref([props.datetime.format('YYYY'), props.datetime.format('MM'), props.datetime.format('DD')]);
let currentTime = $ref([props.datetime.format('HH'), props.datetime.format('mm'), props.datetime.format('ss')]);

const setDateTime = () => {
  emits('update:datetime', dayjs(`${currentDate.join('-')} ${currentTime.join(':')}`));
  emits('update:show', false);
};

const open = () => {
  isDate = true;
  currentDate = [props.datetime.format('YYYY'), props.datetime.format('MM'), props.datetime.format('DD')];
  currentTime = [props.datetime.format('HH'), props.datetime.format('mm'), props.datetime.format('ss')];
};
</script>

<style lang="scss" scoped></style>
