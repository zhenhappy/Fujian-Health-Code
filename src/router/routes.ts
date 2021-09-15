import type { RouteRecordRaw } from 'vue-router';

import { BUILD_DATE, APP_VERSION } from '@/config';

const Home: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    redirect: '/code',
  },
  {
    path: '/code',
    name: 'Code',
    meta: {
      title: '福建健康码',
    },
    component: () => import('../views/Code/Code.vue'),
  },
  {
    path: '/fcode',
    name: 'FamilyCode',
    meta: {
      title: '亲友健康码',
    },
    component: () => import('../views/FamilyCode/FamilyCode.vue'),
  },
  {
    path: '/xcode',
    name: 'XCode',
    meta: {
      title: '通信行程卡',
    },
    component: () => import('../views/XCode/XCode.vue'),
  },
  {
    path: '/ztcode',
    name: 'ZTCode',
    meta: {
      title: '张贴码',
    },
    component: () => import('../views/ZTCode/ZTCode.vue'),
  },
  {
    path: '/report',
    name: 'Report',
    meta: {
      title: '核酸检测',
    },
    component: () => import('../views/Report/Report.vue'),
  },
  {
    path: '/48report',
    name: '48Report',
    meta: {
      title: '核酸采样记录',
    },
    component: () => import('../views/Report/48Report.vue'),
  },
];

const ClearCache: RouteRecordRaw[] = [
  {
    name: '/clear',
    path: '/clear',
    component: {
      async beforeRouteEnter() {
        if (window.name !== 'refreshed') {
          window.localStorage.clear();
          window.sessionStorage.clear();
          const cacheNames = await window.caches?.keys();
          await Promise.all(cacheNames?.map((cacheName) => window.caches.delete(cacheName)));
          const cookies = await window.cookieStore?.getAll();
          await Promise.all(cookies?.map(({ name }) => window.cookieStore.delete(name)));
          const databases = await window.indexedDB?.databases();
          await Promise.all(databases?.map(({ name }) => window.indexedDB.deleteDatabase(name!)));
          await window.serviceWorker?.update();
          setTimeout(() => {
            window.name = 'refreshed';
            window.location.reload();
          }, 1e3);
        }
      },
      beforeRouteLeave() {
        window.name = '';
      },
      computed: {
        refreshed: () => window.name === 'refreshed',
      },
      template: `
        <div style="text-align: center;
                    margin-top: 50px;
                    margin-top: calc(50px + constant(safe-area-inset-top));
                    margin-top: calc(50px + env(safe-area-inset-top));">
          <h1>{{ refreshed ? '缓存清除成功' : '正在清空缓存...' }}</h1>
          <p>APP_VERSION: ${APP_VERSION}</p>
          <p>BUILD_DATE: ${BUILD_DATE}</p>
        </div>
      `,
    },
  },
];

const NotFound: RouteRecordRaw[] = [
  {
    name: '/404',
    path: '/:pathMatch(.*)*',
    component: {
      template: `
        <div style="text-align: center;">
          <h1>Page Not Found</h1>
          <p>${window.location.href}</p>
        </div>
      `,
    },
  },
];

export default [...Home, ...ClearCache, ...NotFound];
