import routes from './routes'
import { useTitleStore } from '@/stores/title'
import { createRouter, createWebHashHistory } from 'vue-router'


const router = createRouter({
  routes,
  history: createWebHashHistory(),
  scrollBehavior: () => ({ top: 0 })
})

router.beforeEach(async (to, from, next) => {
  const titleStore = useTitleStore()

  if (to.meta.title) {
    document.title = to.meta.title as string
    titleStore.title = to.meta.title as string
  }
  next()
})

export default router
