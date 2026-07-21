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

### Requirement: 聊天界面
系统 SHALL 在"调试预览"区域实现聊天对话界面。

#### Scenario: 消息列表布局
- **WHEN** 渲染聊天界面
- **THEN** 消息列表区域 SHALL 可滚动（overflow-y-auto）
- **AND** 每条消息 SHALL 使用 Flex 布局（flex gap-3）
- **AND** 消息之间 SHALL 有间距（space-y-4）

#### Scenario: 用户消息样式
- **WHEN** 渲染用户消息
- **THEN** 头像 SHALL 为圆形（rounded-full），蓝色背景（bg-blue-500）
- **AND** 头像内 SHALL 显示用户 SVG 图标
- **AND** 用户名称 SHALL 显示"用户"
- **AND** 消息气泡 SHALL 为蓝色背景（bg-blue-500），白色文字（text-white）
- **AND** 气泡 SHALL 有圆角（rounded-lg），内边距（px-4 py-2）

#### Scenario: AI 消息样式
- **WHEN** 渲染 AI 消息
- **THEN** 头像 SHALL 为圆形（rounded-full），绿色背景（bg-green-500）
- **AND** 头像内 SHALL 显示 AI SVG 图标（地球/智能图标）
- **AND** AI 名称 SHALL 显示"AI助手"
- **AND** 消息气泡 SHALL 为灰色背景（bg-gray-100），黑色文字（text-gray-800）
- **AND** 气泡 SHALL 有圆角（rounded-lg），内边距（px-4 py-2）

#### Scenario: 底部输入框布局
- **WHEN** 渲染输入框区域
- **THEN** 输入框 SHALL 固定在底部（固定高度区域）
- **AND** 内边距 SHALL 为 24px（p-6）
- **AND** 布局 SHALL 为左右排列（flex gap-4 items-center）

#### Scenario: 清空按钮
- **WHEN** 显示清空按钮
- **THEN** 仅显示图标（无文字）
- **AND** 图标大小 SHALL 为 24px（:size="24"）
- **AND** 使用 Arco Design IconDelete 组件

#### Scenario: 输入框样式
- **WHEN** 渲染输入框
- **THEN** 输入框 SHALL 占满剩余宽度（flex-1）
- **AND** 高度 SHALL 增加（py-4）
- **AND** 边框 SHALL 为圆角（rounded-lg）
- **AND** 聚焦时边框颜色 SHALL 变为蓝色（focus:border-blue-500）

#### Scenario: 输入框图标
- **WHEN** 渲染输入框右侧图标
- **THEN**  SHALL 包含加号图标（IconPlus）和发送图标（IconSend）
- **AND** 图标大小 SHALL 为 22px（:size="22"）
- **AND** 图标 SHALL 绝对定位在输入框右侧（absolute right-3）

#### Scenario: 消息交互
- **WHEN** 用户输入消息并发送
- **THEN** 消息 SHALL 添加到消息列表
- **AND** 输入框 SHALL 清空
- **AND** 模拟 AI SHALL 自动回复

### Requirement: 聊天消息状态管理
系统 SHALL 实现聊天功能的状态管理和消息交互。

#### Scenario: 响应式数据定义
- **WHEN** 初始化聊天组件
- **THEN** 系统 SHALL 定义以下响应式数据：
  - `messages`: Message[] - 消息列表，初始值为 []
  - `query`: string - 输入框内容，初始值为 ""
  - `loading`: boolean - 请求加载状态，初始值为 false

#### Scenario: 消息数据结构
- **WHEN** 定义消息类型
- **THEN** 系统 SHALL 定义 Message 接口：
  - `role`: "human" | "ai" - 消息角色
  - `content`: string - 消息内容

#### Scenario: 发送消息校验
- **WHEN** 用户点击发送或按 Enter
- **THEN** 系统 SHALL 校验 query 非空
- **AND** 系统 SHALL 校验非 loading 状态
- **AND** 校验失败 SHALL 不执行发送

#### Scenario: 消息发送流程
- **WHEN** 校验通过
- **THEN** 系统 SHALL 添加用户消息到 messages（role: "human"）
- **AND** 系统 SHALL 清空 query
- **AND** 系统 SHALL 添加 AI 占位消息（role: "ai", content: ""）
- **AND** 系统 SHALL 设置 loading 为 true
- **AND** 系统 SHALL 调用 debugApp 接口发送消息

#### Scenario: 接口响应处理
- **WHEN** 接口返回成功
- **THEN** 系统 SHALL 更新最后一条 AI 消息的 content
- **AND** 系统 SHALL 设置 loading 为 false
- **WHEN** 接口返回失败
- **THEN** 系统 SHALL 移除最后一条 AI 消息
- **AND** 系统 SHALL 设置 loading 为 false

#### Scenario: Loading 状态显示
- **WHEN** loading 为 true 且 AI 消息 content 为空
- **THEN** 系统 SHALL 在 AI 气泡内显示三个圆点 loading 动画
- **AND** 每个圆点 SHALL 为圆形（rounded-full），大小为 w-2 h-2
- **AND** 圆点颜色 SHALL 为灰色（bg-gray-400）
- **AND** 三个圆点 SHALL 使用 animate-bounce 实现弹跳动画
- **AND** 动画 SHALL 有 0.1s 的延迟差，形成波浪效果

#### Scenario: 清空功能
- **WHEN** 用户点击清空按钮
- **THEN** 系统 SHALL 重置 messages 为 []
- **AND** 系统 SHALL 重置 query 为 ""

#### Scenario: 空状态展示
- **WHEN** messages.length === 0
- **THEN** 系统 SHALL 显示空状态界面：
  - 居中显示大图标（w-20 h-20）
  - 下方显示"ChatGpt聊天机器人"文字
  - 文字样式：text-lg font-medium text-gray-600

#### Scenario: 空状态与列表切换动画
- **WHEN** messages 从空变为有数据，或从有数据变为空
- **THEN** 系统 SHALL 使用 Vue transition 实现淡入淡出动画
- **AND** 动画时长 SHALL 为 0.3s
- **AND** 过渡效果 SHALL 为 ease

#### Scenario: 发送按钮颜色状态
- **WHEN** query 为空或仅包含空白字符
- **THEN** 发送按钮颜色 SHALL 为灰色（text-gray-300）
- **WHEN** query 有内容
- **THEN** 发送按钮颜色 SHALL 变为蓝色（text-blue-500）
- **AND** 鼠标悬停时颜色加深（hover:text-blue-600）

#### Scenario: 输入框禁用状态
- **WHEN** loading 为 true
- **THEN** 系统 SHALL 禁用输入框（:disabled="loading"）
- **AND** 系统 SHALL 禁用发送按钮（:disabled="loading || !query.trim()"）

### Requirement: 样式实现方式
系统 SHALL 使用 Tailwind CSS 实现所有样式。

#### Scenario: Tailwind 类使用
- **WHEN** 定义样式
- **THEN** 所有样式 SHALL 使用 Tailwind CSS 工具类
- **AND** 支持使用任意值语法（如 w-[60%], h-[72px]）
- **AND** 颜色系统 SHALL 使用 Tailwind 默认色板
