# 福建健康码

> **⚠️ 归档说明**：这是一个陈年老项目，从旧仓库里翻出来的。健康码已成为历史，本项目也已不再维护，仅作纪念留档。代码风格和依赖版本都停留在那个年代，请勿用于生产环境。

基于 Vue 3 + Vite + TypeScript 的移动端 Web 应用（PWA），复刻「福建健康码」页面。纯前端实现，无后端接口，所有用户信息（姓名、身份证、手机号、地址等）均由本地预置名单随机生成，数据持久化在浏览器本地存储中，仅供学习与演示使用。

## 功能页面

| 路由 | 页面 | 说明 |
| ---- | ---- | ---- |
| `/code` | 福建健康码 | 主页面，展示健康码二维码及疫苗、核酸等入口 |
| `/fcode` | 亲友健康码 | 管理和查看亲友健康码 |
| `/xcode` | 通信行程卡 | 行程卡二维码展示 |
| `/ztcode` | 张贴码 | 场所张贴码展示 |
| `/report` | 核酸检测 | 核酸检测结果展示 |
| `/48report` | 核酸采样记录 | 48 小时核酸采样记录 |
| `/clear` | 清空缓存 | 一键清除 localStorage / 缓存 / SW 等本地数据 |

## 技术栈

- **框架**：Vue 3（启用 Reactivity Transform，支持 `$ref()` 语法）+ TypeScript
- **构建**：Vite 3，`@vitejs/plugin-legacy` 兼容 Chrome >= 49
- **状态管理**：Pinia + pinia-plugin-persistedstate（本地持久化）
- **UI / 样式**：Vant 4 + WindiCSS + SCSS + postcss-pxtorem（rem 移动端适配）
- **二维码**：qrcode
- **PWA**：vite-plugin-pwa（支持添加到主屏幕，自动更新 Service Worker）
- **包管理**：pnpm（通过 Volta 固定 Node 20.11.1 / pnpm 8.15.4）

## 快速开始

```sh
# 安装依赖
pnpm install

# 启动开发服务器（默认端口 3000）
pnpm dev

# 构建生产版本
pnpm build
```

> 注意：`vite.config.ts` 中 `base` 为 `/health-code/`，本地部署到根路径时需自行调整。

## 目录结构

```
├── public                  # 静态资源（PWA 图标、字体）
├── src
│   ├── components          # 公共组件（用户/时间/地址/亲友设置、页头）
│   ├── config              # 构建信息、预置姓名身份证名单、地址名单
│   ├── directive           # 自定义指令
│   ├── router              # 路由配置
│   ├── stores              # Pinia 状态（用户、标题）
│   ├── style               # 全局样式（SCSS 变量、字体）
│   ├── utils               # 工具函数（随机用户/地址/手机号生成等）
│   ├── views               # 页面
│   │   ├── Code            # 福建健康码
│   │   ├── FamilyCode      # 亲友健康码
│   │   ├── XCode           # 通信行程卡
│   │   ├── ZTCode          # 张贴码
│   │   ├── Report          # 核酸检测 / 采样记录
│   │   ├── OldCode         # 旧版健康码（留档）
│   │   ├── Login           # 登录页
│   │   └── Reason          # 申诉页
│   ├── App.vue
│   └── main.ts
├── types                   # 全局类型声明
├── vite.config.ts          # Vite 配置（含 PWA、路径别名、构建信息注入）
└── .github/workflows       # GitHub Actions 构建部署
```

## 部署

项目通过 GitHub Actions 自动构建部署：推送到 `main` 分支后自动执行 `pnpm build`，并将 `dist` 目录通过 SCP 上传至服务器（服务器信息通过 Secrets `HOST` / `KEY` / `USERNAME` / `WEB_ROOT` 配置）。

## 声明

本项目仅用于技术学习与界面演示，所有展示数据均为随机生成的虚构数据，与任何真实用户及官方系统无关，请勿用于实际防疫场景。
