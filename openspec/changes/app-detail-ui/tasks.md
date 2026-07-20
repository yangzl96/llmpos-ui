## 1. 创建 DetailView 组件结构

- [x] 1.1 创建 `src/views/space/auth/DetailView.vue`
- [x] 1.2 设置组件基础结构（template/script/style）
- [x] 1.3 添加路由参数获取逻辑（useRoute）

## 2. 实现顶部导航栏

- [x] 2.1 实现 72px 高度导航栏（h-[72px]）
- [x] 2.2 设置浅灰色背景（bg-gray-100）
- [x] 2.3 添加底部边框（border-b border-gray-200）
- [x] 2.4 显示 App ID 标签和值

## 3. 实现标题栏

- [x] 3.1 实现宽度撑满的标题栏容器（w-full）
- [x] 3.2 左侧标题 "应用编排" 占 60% 宽度（w-[60%]）
- [x] 3.3 右侧标题 "调试预览" 自适应宽度（flex-1）
- [x] 3.4 添加阴影效果（shadow-md）
- [x] 3.5 添加边框分隔（border-b border-r）
- [x] 3.6 设置标题文字样式（text-lg font-semibold text-gray-800）

## 4. 实现内容区布局

- [x] 4.1 实现 Flex 布局容器（flex flex-1）
- [x] 4.2 左侧区域占 60% 宽度（w-[60%]）
- [x] 4.3 右侧区域自适应宽度（flex-1）
- [x] 4.4 添加边框分隔（border-r border-b）
- [x] 4.5 设置内边距（p-6）
- [x] 4.6 添加溢出滚动（overflow-auto）

## 5. 实现内容卡片

- [x] 5.1 创建卡片容器（h-full border rounded-lg p-4）
- [x] 5.2 左侧卡片标题 "人设与回复逻辑"
- [x] 5.3 右侧卡片标题 "应用能力"
- [x] 5.4 添加示例内容

## 6. 验证和测试

- [ ] 6.1 访问 `/space/apps/123` 验证布局
- [ ] 6.2 检查各区域尺寸是否符合规范
- [ ] 6.3 验证 Tailwind 类是否正确应用