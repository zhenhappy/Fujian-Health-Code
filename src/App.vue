<template>
  <Header/>
  <suspense>
    <router-view v-if="show"/>
  </suspense>
</template>

<script setup>
import { nextTick, provide } from 'vue'
import Header from '@/components/Header.vue'

let show = $ref(true)
let reload = $ref(() => (show = false, nextTick(() => (show = true))))
provide('reload', reload)
</script>
