## Context

项目需要统一的 UI 组件库。Arco Design Vue 是字节跳动出品的企业级设计系统，提供 60+ 组件、完善的 TypeScript 支持和良好的文档。

## Goals / Non-Goals

**Goals:**
- 安装并配置 Arco Design Vue 组件库
- 在 DetailView 中应用 Arco 组件
- 建立组件使用规范

**Non-Goals:**
- 不配置按需引入（使用全局引入简化配置）
- 不覆盖 Arco 默认主题（使用默认样式）

## Decisions

### 1. 全局引入 vs 按需引入

**决策:** 使用全局引入方式 `app.use(ArcoVue)`

**理由:**
- 配置简单，无需额外配置 vite 插件
- 适合中小型项目
- 便于快速开发

**替代方案:** 按需引入（unplugin-vue-components）。放弃原因：当前项目规模不大，全局引入更简单。

### 2. 组件命名规范

**决策:** 使用 Arco 前缀 `a-xxx`

**示例:**
- `a-page-header`
- `a-typography-title`
- `a-card`
- `a-list`

**理由:** 符合 Vue 组件库惯例，避免命名冲突。

### 3. 样式覆盖策略

**决策:** 优先使用组件 props 控制样式，其次使用 CSS 类覆盖

**示例:**
```vue
<!-- 使用 props -->
<a-card :bordered="false">

<!-- 使用 Tailwind 类覆盖 -->
<a-typography-title class="m-4">
```

## Risks / Trade-offs

| 风险 | 缓解措施 |
|------|---------|
| 包体积增大 | 后续可配置按需引入优化 |
| 样式冲突 | Arco 样式先导入，Tailwind 后导入 |
| 学习成本 | 参考 Arco 官方文档 |

## Migration Plan

1. 安装 `@arco-design/web-vue`
2. 更新 `main.ts` 引入样式和注册组件
3. 更新 `DetailView.vue` 使用 Arco 组件
4. 验证组件正常显示

回滚策略：移除 main.ts 中的 Arco 引入，恢复 DetailView.vue 原代码。