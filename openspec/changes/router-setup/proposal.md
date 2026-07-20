## Why

当前应用只有一个页面，随着功能扩展需要多页面导航。通过引入 Vue Router 实现前端路由，可以构建单页应用（SPA），提供流畅的用户体验，同时支持页面间的参数传递和状态管理。

## What Changes

- **新增路由系统规范** (`specs/router/spec.md`)
  - 定义路由配置结构
  - 规范布局组件使用方式
  - 明确路由路径命名约定

- **安装和配置 Vue Router**
  - 安装 `vue-router` 依赖
  - 创建 `src/router/index.ts` 路由配置文件
  - 配置 history 模式路由

- **创建布局组件**
  - `src/layouts/DefaultLayout.vue` - 默认页面框架（包含导航等公共元素）

- **创建页面视图**
  - `src/views/pages/HomeView.vue` - 首页
  - `src/views/spaces/ListView.vue` - 应用列表页

- **配置路由映射**
  - `/` → HomeView（首页）
  - `/space/app` → ListView（应用列表）

- **更新应用入口**
  - 修改 `src/main.ts` 注册路由
  - 修改 `src/App.vue` 使用 `<router-view>`

## Capabilities

### New Capabilities
- `router`: 前端路由系统，支持多页面导航、布局嵌套、路由参数传递

### Modified Capabilities
<!-- 无现有 spec 需要修改 -->

## Impact

- **用户体验**: 实现无刷新页面切换，提升应用流畅度
- **代码结构**: 页面按路由模块组织，便于维护和扩展
- **开发效率**: 支持路由懒加载、导航守卫等高级特性
- **无破坏性变更**: 新增路由系统，不影响现有代码