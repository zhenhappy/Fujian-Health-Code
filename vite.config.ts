import dayjs from 'dayjs';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { resolve, extname } from 'path';
import { execSync } from 'child_process';
import legacy from '@vitejs/plugin-legacy';
import windiCSS from 'vite-plugin-windicss';
import { VitePWA as pwa } from 'vite-plugin-pwa';
import { createHtmlPlugin } from 'vite-plugin-html';

export default defineConfig(({ mode: MODE }) => {
  const BASE_URL = '/health-code/';
  const APP_VERSION = `v${process.env.npm_package_version}`;
  const BUILD_DATE = dayjs().format('YYYY-MM-DD HH:mm:ss');
  const GIT_DATE = dayjs(execSync('git log --pretty=format:"%cd" -1').toString().trim()).format('YYYY-MM-DD HH:mm:ss');
  const GIT_HASH = execSync('git rev-parse --short HEAD').toString().trim();

  return {
    base: BASE_URL,
    define: {
      VITE_GIT_DATE: JSON.stringify(GIT_DATE),
      VITE_GIT_HASH: JSON.stringify(GIT_HASH),
      VITE_BUILD_DATE: JSON.stringify(BUILD_DATE),
      VITE_APP_VERSION: JSON.stringify(APP_VERSION),
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@use "@/style/variable.scss" as *;',
        },
      },
    },
    resolve: {
      alias: {
        vue: 'vue/dist/vue.esm-bundler.js',
        '@': resolve('src'),
        APP: resolve('src/App'),
        ASSETS: resolve('src/assets'),
        AXIOS: resolve('src/axios'),
        COMPONENTS: resolve('src/components'),
        CONFIG: resolve('src/config'),
        FILTERS: resolve('src/filters'),
        HOOKS: resolve('src/hooks'),
        IMG: resolve('src/assets/img'),
        ROUTER: resolve('src/router'),
        STORE: resolve('src/store'),
        STYLE: resolve('src/style'),
        UTILS: resolve('src/utils'),
        VIEWS: resolve('src/views'),
      },
    },
    server: {
      port: 3000,
      open: '/',
      host: '0.0.0.0',
    },
    build: {
      assetsInlineLimit: 1024 * 1024,
      rollupOptions: {
        output: {
          assetFileNames(assetInfo) {
            const assetPatterns = <const>[
              ['media', /\.(mp4|webm|ogg|mp3|wav|flac|aac|swf)(\?.*)?$/i],
              ['img', /\.(png|jpe?g|gif|ico|svg|webp)(\?.*)?$/i],
              ['font', /\.(woff2?|eot|ttf|otf)(\?.*)?$/i],
              ['css', /\.(s?css|less|styl)(\?.*)?$/i],
            ];
            const ext = extname(assetInfo.name || '');
            let folder = 'misc';
            for (const [name, pattern] of assetPatterns) {
              if (pattern.test(ext)) {
                folder = name;
                break;
              }
            }
            return `${folder}/[name]-[hash][extname]`;
          },
          chunkFileNames: 'js/[name]-[hash].js',
          entryFileNames: 'js/[name]-[hash].js',
        },
      },
    },
    plugins: [
      vue({
        // 启用Ref Sugar支持，识别$ref(), $computed()等写法
        reactivityTransform: true,
      }),
      windiCSS(),
      createHtmlPlugin({
        minify: true,
        /**
         * After writing entry here, you will not need to add script tags in `index.html`, the original tags need to be deleted
         * @default src/main.ts
         */
        entry: '/src/main.ts',
        /**
         * If you want to store `index.html` in the specified folder, you can modify it, otherwise no configuration is required
         * @default index.html
         */
        template: 'index.html',

        /**
         * Data that needs to be injected into the index.html ejs template
         */
        inject: {
          data: {
            MODE,
            BASE_URL,
            GIT_HASH,
            GIT_DATE,
            BUILD_DATE,
            APP_VERSION,
          },
        },
      }),
      legacy({
        targets: ['chrome >= 49'],
      }),
      pwa({
        manifest: {
          id: '/health-code/',
          name: '福建健康码',
          description: '福建健康码',
          short_name: '福建健康码',
          theme_color: '#ffffff',
          background_color: '#ffffff',
          start_url: '/health-code/',
          display: 'standalone',
          icons: [
            { src: '/health-code/icon-512x512.png', sizes: '512x512', type: 'image/png' },
            { src: '/health-code/icon-256x256.png', sizes: '256x256', type: 'image/png' },
            { src: '/health-code/icon-192x192.png', sizes: '192x192', type: 'image/png' },
            { src: '/health-code/icon-180x180.png', sizes: '180x180', type: 'image/png' },
            { src: '/health-code/icon-152x152.png', sizes: '152x152', type: 'image/png' },
            { src: '/health-code/icon-144x144.png', sizes: '144x144', type: 'image/png' },
            { src: '/health-code/icon-120x120.png', sizes: '120x120', type: 'image/png' },
            { src: '/health-code/icon-114x114.png', sizes: '114x114', type: 'image/png' },
            { src: '/health-code/icon-76x76.png', sizes: '76x76', type: 'image/png' },
            { src: '/health-code/icon-72x72.png', sizes: '72x72', type: 'image/png' },
            { src: '/health-code/icon-60x60.png', sizes: '60x60', type: 'image/png' },
            { src: '/health-code/icon-57x57.png', sizes: '57x57', type: 'image/png' },
          ],
          shortcuts: [
            {
              name: '福建健康码',
              short_name: '福建健康码',
              description: '福建健康码',
              url: '/health-code/',
              icons: [
                { src: '/health-code/icon-512x512.png', sizes: '512x512', type: 'image/png' },
                { src: '/health-code/icon-256x256.png', sizes: '256x256', type: 'image/png' },
                { src: '/health-code/icon-192x192.png', sizes: '192x192', type: 'image/png' },
                { src: '/health-code/icon-180x180.png', sizes: '180x180', type: 'image/png' },
                { src: '/health-code/icon-152x152.png', sizes: '152x152', type: 'image/png' },
                { src: '/health-code/icon-144x144.png', sizes: '144x144', type: 'image/png' },
                { src: '/health-code/icon-120x120.png', sizes: '120x120', type: 'image/png' },
                { src: '/health-code/icon-114x114.png', sizes: '114x114', type: 'image/png' },
                { src: '/health-code/icon-76x76.png', sizes: '76x76', type: 'image/png' },
                { src: '/health-code/icon-72x72.png', sizes: '72x72', type: 'image/png' },
                { src: '/health-code/icon-60x60.png', sizes: '60x60', type: 'image/png' },
                { src: '/health-code/icon-57x57.png', sizes: '57x57', type: 'image/png' },
              ],
            },
          ],
        },
        registerType: 'autoUpdate',
        devOptions: {
          enabled: true,
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,ico,png,jpg,gif,svg}'],
        },
      }),
    ],
  };
});
