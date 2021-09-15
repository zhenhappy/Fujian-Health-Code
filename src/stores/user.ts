import { ref } from 'vue'
import { defineStore } from 'pinia'
import { getRandomAddress, getRandomUser } from '@/utils/utils'

export const useUserStore = defineStore('user', () => {
  let user = ref<IUser>()
  let family = ref<IUser>()
  let address = ref<IAddress>()
  let addressList = ref<IAddress[]>([])

  if (!user.value) user.value = getRandomUser()
  if (!family.value) family.value = getRandomUser()
  if (!address.value) address.value = getRandomAddress()

  return { user, family, address, addressList }
}, {
  persist: {
    afterRestore: (ctx) => {
      if (ctx.store.user?.isRandom === true) ctx.store.user = getRandomUser()
      if (ctx.store.family?.isRandom === true) ctx.store.family = getRandomUser()
    }
  },
})
