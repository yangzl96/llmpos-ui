## ADDED Requirements

### Requirement: 顶部导航栏
系统 SHALL 提供顶部导航栏，显示当前应用信息。

#### Scenario: 导航栏尺寸和样式
- **WHEN** 渲染应用详情页
- **THEN** 导航栏高度 SHALL 为 72px
- **AND** 背景色 SHALL 为浅灰色（bg-gray-100）
- **AND** 底部 SHALL 有边框（border-b border-gray-200）

#### Scenario: 导航栏内容
- **WHEN** 显示应用信息
- **THEN** 导航栏 SHALL 显示 "App ID:" 标签
- **AND** SHALL 显示当前应用 ID 值
- **AND** ID 值 SHALL 使用等宽字体显示（font-mono）

### Requirement: 标题栏
系统 SHALL 提供标题栏，展示两个功能区域的标题。

#### Scenario: 标题栏布局
- **WHEN** 渲染标题栏
- **THEN** 标题栏宽度 SHALL 撑满父容器（w-full）
- **AND** 左侧标题 "应用编排" 宽度 SHALL 为 60%（w-[60%]）
- **AND** 右侧标题 "调试预览" 宽度 SHALL 自适应（flex-1）

#### Scenario: 标题栏样式
- **WHEN** 渲染标题栏
- **THEN** 标题栏 SHALL 有底部边框（border-b border-gray-200）
- **AND** SHALL 有阴影效果（shadow-md）
- **AND** 左右两侧 SHALL 有垂直分割线（border-r）
- **AND** 背景色 SHALL 为白色（bg-white）

#### Scenario: 标题文字样式
- **WHEN** 显示标题
- **THEN** 字体大小 SHALL 为 lg（text-lg）
- **AND** 字体粗细 SHALL 为 semibold（font-semibold）
- **AND** 颜色 SHALL 为深灰色（text-gray-800）

### Requirement: 内容区布局
系统 SHALL 提供内容区，左右分栏展示不同功能模块。

#### Scenario: 内容区整体布局
- **WHEN** 渲染内容区
- **THEN** 内容区 SHALL 使用 Flex 布局（flex）
- **AND** 高度 SHALL 自适应填充剩余空间（flex-1）
- **AND** 底部 SHALL 有边框（border-b）

#### Scenario: 左侧内容区（应用编排区域）
- **WHEN** 渲染左侧区域
- **THEN** 宽度 SHALL 为 60%（w-[60%]）
- **AND** 右侧 SHALL 有边框分隔（border-r）
- **AND** 内部 SHALL 使用 Flex 布局分两列（flex）

#### Scenario: 左侧第一列（人设与回复逻辑）
- **WHEN** 渲染第一列
- **THEN** 宽度 SHALL 自适应平分（flex-1）
- **AND** 内边距 SHALL 为 24px（p-6）
- **AND** 内容溢出时 SHALL 可滚动（overflow-auto）
- **AND** 标题 SHALL 为 "人设与回复逻辑"

#### Scenario: 左侧第二列（应用能力）
- **WHEN** 渲染第二列
- **THEN** 宽度 SHALL 自适应平分（flex-1）
- **AND** 内边距 SHALL 为 24px（p-6）
- **AND** 内容溢出时 SHALL 可滚动（overflow-auto）
- **AND** 标题 SHALL 为 "应用能力"

#### Scenario: 右侧内容区（调试预览区域）
- **WHEN** 渲染右侧区域
- **THEN** 宽度 SHALL 自适应（flex-1，占40%）
- **AND** 区域 SHALL 暂时留白预留

### Requirement: 内容区样式
系统 SHALL 定义内容区的样式规范。

#### Scenario: 内容标题样式
- **WHEN** 显示内容标题
- **THEN** 字体大小 SHALL 为 md（text-md）
- **AND** 字体粗细 SHALL 为 medium（font-medium）
- **AND** 颜色 SHALL 为 gray-700（text-gray-700）

#### Scenario: 无卡片边框
- **WHEN** 渲染内容模块
- **THEN** 内容区域 SHALL 不使用边框卡片样式
- **AND** 内容直接平铺在白色背景上

### Requirement: 样式实现方式
系统 SHALL 使用 Tailwind CSS 实现所有样式。

#### Scenario: Tailwind 类使用
- **WHEN** 定义样式
- **THEN** 所有样式 SHALL 使用 Tailwind CSS 工具类
- **AND** 支持使用任意值语法（如 w-[60%], h-[72px]）
- **AND** 颜色系统 SHALL 使用 Tailwind 默认色板