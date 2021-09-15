import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useTitleStore = defineStore('title', () => {
  let title = ref<string>('福建健康码')

  return { title }
})
