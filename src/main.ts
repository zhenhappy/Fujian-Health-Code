import { createApp } from 'vue'
import App from './App.vue'
import style from './style'
import router from './router'
import { createPinia } from 'pinia'
import { createHead } from '@vueuse/head'
import { createDirective } from './directive'
import { setToastDefaultOptions } from 'vant'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

setToastDefaultOptions('text', {
  position: 'bottom',
  forbidClick: true
})
setToastDefaultOptions('loading', {
  duration: 0,
  position: 'middle',
  forbidClick: true,
  loadingType: 'spinner'
})

window.addEventListener('beforeinstallprompt', function (e) {
  // 阻止默认提示弹出
  e.preventDefault()
  // 把事件存起来
  window.savedPrompt = e
})

const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

const app = createApp(App)
const head = createHead()
const directive = createDirective()
app.use(head)
app.use(pinia)
app.use(style)
app.use(router)
app.use(directive)
app.mount('#app')
