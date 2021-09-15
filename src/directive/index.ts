import eruda from 'eruda';
import AnyTouch from 'any-touch';
import copy from 'copy-to-clipboard';
import { useDebounceFn } from '@vueuse/core';

import type { Snippets } from 'eruda';
import type { App } from '@vue/runtime-core';

export const click = (el: HTMLElement, times: number, callback: Function) => {
  let clickCount = 0;
  const resetClickCount = useDebounceFn(() => (clickCount = 0), 5e2);
  el.onclick = (e) => {
    e.stopPropagation();
    clickCount++;
    resetClickCount();
    if (clickCount === times && typeof callback === 'function') callback();
  };
};

export const hold = (el: HTMLElement, time: number, callback: Function) => {
  let timeout: NodeJS.Timeout;
  const at = new AnyTouch(el);
  at.on('press', (e) => {
    timeout = setTimeout(() => {
      if (typeof callback === 'function') callback();
    }, time);
  });
  at.on('pressup', (e) => {
    clearTimeout(timeout);
  });
};

export const clearCache = () => {
  window.localStorage.clear();
  window.sessionStorage.clear();
  window.caches.keys().then((cacheNames) => {
    cacheNames.forEach((cacheName) => window.caches.delete(cacheName));
  });
  window.cookieStore?.getAll().then((cookies) => {
    cookies.forEach(({ name }) => window.cookieStore.delete(name));
  });
  window.indexedDB.databases().then((databases) => {
    databases.forEach(({ name }) => window.indexedDB.deleteDatabase(name as string));
  });
  window.serviceWorker?.update();
  alert('Clear Success');
};

export const copyUrl = () => copy(window.location.href);

export const copyAccessToken = () => {
  const accessToken = window.localStorage.getItem('QKidsAccess');
  if (accessToken) copy(accessToken);
};

export const loadEruda = () => {
  eruda.init();
  let snippets = eruda.get('snippets') as Snippets;
  snippets.add('Clear Cache', clearCache, 'Clear website cache');
  snippets.add('Copy Url', copyUrl, 'Copy current url to clipboard');
  snippets.add('Copy Access Token', copyAccessToken, "Copy current user's accessToken to clipboard");
};

export const createDirective = () => ({
  install(app: App) {
    app.directive('click', {
      mounted(el, binding, vnode) {
        click(el, 10, binding.value);
      },
    });
    app.directive('debug', {
      mounted(el) {
        click(el, 10, () => loadEruda());
      },
    });
    app.directive('eruda', {
      mounted(el) {
        click(el, 10, () => loadEruda());
      },
    });
    app.directive('hold', {
      mounted(el, binding, vnode) {
        hold(el, 5e3, binding.value);
      },
    });
  },
});
