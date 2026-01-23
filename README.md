# UniApp Vue3 模板项目

## 项目简介

这是一个基于 UniApp + Vue 3 + Vite 的跨平台移动应用模板，集成了 uView Plus 组件库，支持开发 H5、微信小程序、支付宝小程序等多个平台的应用。

## 技术栈

- **框架**: UniApp 3.0.0-4060420250429001
- **Vue 版本**: Vue 3.4.21
- **构建工具**: Vite 5.2.8
- **UI 组件库**: uView Plus 3.6.18
- **日期处理**: dayjs 1.11.19
- **样式预处理器**: SCSS 1.96.0

## 项目结构

```
├── .hbuilderx/          # HBuilderX 配置文件
├── src/                 # 源代码目录
│   ├── config/          # 应用配置
│   │   └── app.js       # 全局配置文件
│   ├── pages/           # 页面目录
│   │   ├── dine/        # 商城页面   
│   │   ├── index/       # 首页
│   │   ├── mine/        # 个人中心
│   │   └── order/       # 订单
│   ├── static/          # 静态资源目录
│   ├── App.vue          # 应用根组件
│   ├── main.js          # 应用入口文件
│   ├── manifest.json    # UniApp 配置文件
│   ├── pages.json       # 页面配置文件
│   ├── shime-uni.d.ts   # TypeScript 类型声明
│   └── uni.scss         # UniApp 全局样式
├── .gitignore           # Git 忽略文件
├── index.html           # HTML 模板
├── package-lock.json    # npm 依赖锁定文件
├── package.json         # npm 依赖配置
├── shims-uni.d.ts       # TypeScript 类型声明
└── vite.config.js       # Vite 配置文件
```

## 安装

### 环境要求

- Node.js >= 16.0.0
- npm >= 8.0.0 或 yarn >= 1.22.0

### 安装依赖

```bash
# 使用 npm
npm install

# 使用 yarn
yarn install
```

## 启动开发

### H5 开发

```bash
# 启动 H5 开发服务器
npm run dev:h5
```

访问 `http://localhost:5173/` 查看效果。

### 微信小程序开发

```bash
# 启动微信小程序开发服务器
npm run dev:mp-weixin
```

使用微信开发者工具打开 `dist/dev/mp-weixin` 目录查看效果。

### 支付宝小程序开发

```bash
# 启动支付宝小程序开发服务器
npm run dev:mp-alipay
```

使用支付宝开发者工具打开 `dist/dev/mp-alipay` 目录查看效果。

### 其他平台开发

```bash
# 百度小程序
npm run dev:mp-baidu

# QQ 小程序
npm run dev:mp-qq

# 字节跳动小程序
npm run dev:mp-toutiao

# 京东小程序
npm run dev:mp-jd

# 快手小程序
npm run dev:mp-kuaishou

# 小红书小程序
npm run dev:mp-xhs

# 鸿蒙小程序
npm run dev:mp-harmony
```

## 构建发布

### H5 构建

```bash
# 构建 H5 生产版本
npm run build:h5
```

构建结果位于 `dist/build/h5` 目录。

### 微信小程序构建

```bash
# 构建微信小程序生产版本
npm run build:mp-weixin
```

构建结果位于 `dist/build/mp-weixin` 目录，可直接上传到微信小程序后台。

### 其他平台构建

```bash
# 支付宝小程序
npm run build:mp-alipay

# 百度小程序
npm run build:mp-baidu

# QQ 小程序
npm run build:mp-qq

# 字节跳动小程序
npm run build:mp-toutiao

# 京东小程序
npm run build:mp-jd

# 快手小程序
npm run build:mp-kuaishou

# 小红书小程序
npm run build:mp-xhs

# 鸿蒙小程序
npm run build:mp-harmony
```

## 项目配置

### 全局配置

全局配置位于 `src/config/app.js` 文件中，包含以下配置项：

- `SWITCH_DEVELOPMENT`: 是否启用开发环境
- `baseURL`: API 基础路径
- `version`: 应用版本号
- `basePath`: 应用基础路径
- `client`: 客户端类型

### 页面配置

页面配置位于 `src/pages.json` 文件中，包含以下配置项：

- `easycom`: 组件自动引入配置
- `pages`: 页面路由配置
- `tabBar`: 底部导航栏配置
- `globalStyle`: 全局样式配置

### Vite 配置

Vite 配置位于 `vite.config.js` 文件中，包含以下配置项：

- `plugins`: 插件配置
- `resolve.alias`: 路径别名配置

## 开发指南

### 组件使用

项目集成了 uView Plus 组件库，可直接在页面中使用：

```vue
<template>
  <u-button type="primary" @click="handleClick">按钮</u-button>
</template>

<script setup>
const handleClick = () => {
  // 按钮点击事件
}
</script>
```

### API 请求

API 请求配置位于 `src/config/app.js` 文件中的 `baseURL` 配置项，可根据环境自动切换。

### 页面开发

在 `src/pages` 目录下创建新页面，然后在 `src/pages.json` 文件中配置页面路由。

### 样式开发

项目使用 SCSS 作为样式预处理器，可在页面中使用：

```vue
<style lang="scss">
.container {
  width: 100%;
  padding: 20rpx;
}
</style>
```
### 删除uniapp自带的顶部栏后，为防止打包app后，手机运行，全局背景色遮盖住手机状态栏，在每个组件内配置此代码（示例），取到状态栏的高度，自定义
const systemInfo = uni.getSystemInfoSync();
statusBarHeight.value = (systemInfo.statusBarHeight * 4) < 160 ? 160 : systemInfo.statusBarHeight * 4;
  
## 注意事项

1. 开发前请确保已安装 Node.js 和相应的开发工具
2. 微信小程序开发需要安装微信开发者工具
3. 支付宝小程序开发需要安装支付宝开发者工具
4. 其他平台开发需要安装相应的开发者工具
5. 开发过程中请遵守各平台的开发规范

## 常见问题

### 如何修改 API 基础路径？

修改 `src/config/app.js` 文件中的 `baseURL` 配置项。

### 如何添加新页面？

1. 在 `src/pages` 目录下创建新页面目录和文件
2. 在 `src/pages.json` 文件中配置页面路由

### 如何修改底部导航栏？

修改 `src/pages.json` 文件中的 `tabBar` 配置项。

### 如何切换开发环境和生产环境？

修改 `src/config/app.js` 文件中的 `SWITCH_DEVELOPMENT` 配置项。

## 许可证

MIT License
