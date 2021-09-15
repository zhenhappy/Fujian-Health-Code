/// <reference types="vite/client" />
/// <reference types="vue/macros-global" />
/// <reference types="vite-plugin-pwa/client" />

interface IUser {
  name: string
  idCard: string
  mobile: string
  isRandom?: boolean
}

interface IAddress {
  shortName: string
  name: string
  address: string
}
