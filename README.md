# MiX AI Studio

一个基于 Vue 3 和 Vite 的多页面前端演示项目，包含产品首页与注册页两个独立入口。

## 项目简介

- 首页用于展示 AI 模型矩阵，并支持切换不同模型的文案、参数和视觉主题
- 注册页提供完整的表单校验、提交态和反馈提示
- 整个项目已经从原始静态 HTML 重构为 Vue 组件化结构

## 技术栈

- Vue 3
- Vite 6

## 本地运行

安装依赖：

```bash
npm install
```

启动开发服务器：

```bash
npm run dev
```

构建生产版本：

```bash
npm run build
```

预览构建结果：

```bash
npm run preview
```

## 页面入口

- `index.html`：产品首页入口
- `login.html`：注册页入口

当前 Vite 已配置为多页面构建，执行 `npm run build` 后会同时输出这两个页面。

## 目录结构

```text
.
├─ index.html
├─ login.html
├─ package.json
├─ vite.config.js
└─ src
   ├─ index-main.js
   ├─ login-main.js
   ├─ components
   │  └─ BaseInput.vue
   ├─ index
   │  └─ App.vue
   └─ login
      └─ App.vue
```

## 已完成内容

- 将首页从静态 DOM 逻辑重构为 Vue 页面
- 将注册页从静态表单逻辑重构为 Vue 页面
- 抽离可复用输入组件 `BaseInput.vue`
- 使用 Vite 多页面配置统一管理首页和注册页入口
- 保留原有视觉风格，并将页面交互改为 Vue 响应式实现

## 说明

当前注册提交仍为前端模拟请求，尚未接入真实后端接口。如果后续需要，可以继续补：

- Vue Router 单页化改造
- Pinia 状态管理
- 与真实 API 对接
- 页面公共样式和数据模块抽离
