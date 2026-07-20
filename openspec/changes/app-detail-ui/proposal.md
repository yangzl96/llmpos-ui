## Why

应用详情页（DetailView）需要统一的 UI 布局规范，以确保视觉一致性。该页面包含顶部导航、标题栏分栏、内容区左右布局等复杂结构，需要明确定义各区域的尺寸、颜色、边框等样式规范，便于后续维护和复用。

## What Changes

- **新增应用详情页 UI 规范** (`specs/app-detail-ui/spec.md`)
  - 定义顶部导航栏规范（高度72px、浅灰背景）
  - 定义标题栏规范（60%/40%分栏、带阴影）
  - 定义内容区布局规范（左右分栏、带边框）

- **使用 Tailwind CSS 实现**
  - 所有样式使用 Tailwind 工具类
  - 支持响应式设计
  - 保持与现有设计系统一致

- **更新 DetailView.vue**
  - 按照规范实现 UI 布局

## Capabilities

### New Capabilities
- `app-detail-ui`: 应用详情页 UI 布局规范，涵盖导航栏、标题栏、内容区的样式和布局标准

### Modified Capabilities
<!-- 无现有 spec 需要修改 -->

## Impact

- **视觉一致性**: 统一的页面布局规范
- **开发效率**: 复用 Tailwind 工具类快速构建
- **可维护性**: 规范化的样式定义便于后续调整
- **无破坏性变更**: 仅新增 UI 规范，不影响其他页面