## Context

当前应用是单页面结构，随着功能扩展需要支持多页面导航。Vue Router 是 Vue 官方路由管理器，适合构建单页应用。

## Goals / Non-Goals

**Goals:**
- 安装配置 Vue Router 4
- 实现 layout + view 的嵌套路由结构
- 配置两个路由：首页 `/` 和应用列表 `/space/app`
- 使用 history 模式

**Non-Goals:**
- 不实现路由懒加载（当前简单场景不需要）
- 不实现路由守卫（当前无权限需求）
- 不涉及动态路由

## Decisions

### 1. 使用 Flat 路由结构

**决策:** 路由配置直接映射到组件，不使用嵌套路由。

```typescript
{
  path: '/',
  component: HomeView
},
{
  path: '/space/app',
  component: ListView
}
```

**理由:** 当前只有简单页面，无需复杂的嵌套路由。

### 2. 页面组织方式

**决策:** 按功能域组织视图文件。

```
src/views/
├── pages/          # 通用页面
│   └── HomeView.vue
└── spaces/         # Space 相关页面
    └── ListView.vue
```

**理由:** 清晰的文件结构，便于扩展。

## Risks / Trade-offs

| 风险 | 缓解措施 |
|------|---------|
| 路由冲突 | 使用明确的路径命名 |
| 404 处理 | 后续添加 catch-all 路由 |

## Migration Plan

1. 安装 vue-router
2. 创建 router/index.ts
3. 创建 layouts/DefaultLayout.vue
4. 创建 views
5. 更新 main.ts 和 App.vue