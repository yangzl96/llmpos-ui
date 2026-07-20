
## 1. 安装 Vue Router

- [x] 1.1 安装 vue-router - `npm install vue-router@4`
- [x] 1.2 验证 package.json 中已添加依赖

## 2. 创建布局组件

- [x] 2.1 创建 `src/layouts/` 目录
- [x] 2.2 创建 `src/layouts/DefaultLayout.vue`
- [x] 2.3 在 DefaultLayout 中添加 `<router-view>`
- [x] 2.4 添加提示文本标识布局组件

## 3. 创建页面视图

- [x] 3.1 创建 `src/views/pages/` 目录
- [x] 3.2 创建 `src/views/pages/HomeView.vue`
- [x] 3.3 在 HomeView 中添加提示文本 "Home Page"
- [x] 3.4 创建 `src/views/spaces/` 目录
- [x] 3.5 创建 `src/views/spaces/ListView.vue`
- [x] 3.6 在 ListView 中添加提示文本 "Space App List Page"

## 4. 配置路由

- [x] 4.1 创建 `src/router/` 目录
- [x] 4.2 创建 `src/router/index.ts`
- [x] 4.3 配置首页路由 `/` → HomeView
- [x] 4.4 配置应用列表路由 `/space/app` → ListView
- [x] 4.5 使用 `createWebHistory` 配置 history 模式

## 5. 更新应用入口

- [x] 5.1 修改 `src/main.ts` - 导入并注册 router
- [x] 5.2 修改 `src/App.vue` - 替换为 `<router-view>`

## 6. 验证路由功能

- [ ] 6.1 启动开发服务器
- [ ] 6.2 访问 `/` 验证显示 HomeView
- [ ] 6.3 访问 `/space/app` 验证显示 ListView
- [ ] 6.4 验证路由切换无页面刷新
