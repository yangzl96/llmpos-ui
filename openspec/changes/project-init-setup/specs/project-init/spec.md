## ADDED Requirements

### Requirement: 环境检查
系统 SHALL 提供环境检查机制，验证开发环境满足项目运行要求。

#### Scenario: Node.js 版本检查
- **WHEN** 开发者运行初始化流程
- **THEN** 系统 SHALL 检查 Node.js 版本 >= 18.0.0
- **AND** 如果版本不满足，显示清晰的升级指引

#### Scenario: npm 版本检查
- **WHEN** 开发者运行初始化流程
- **THEN** 系统 SHALL 检查 npm 版本 >= 9.0.0
- **AND** 如果版本不满足，显示更新命令

### Requirement: 依赖安装
系统 SHALL 定义标准化的依赖安装流程，确保所有依赖正确安装。

#### Scenario: 安装项目依赖
- **WHEN** 执行 `npm install`
- **THEN** 所有 package.json 中的依赖 SHALL 成功安装
- **AND** node_modules 目录 SHALL 生成
- **AND** 安装过程 SHALL 无 ERROR 级别日志

#### Scenario: 验证 TailwindCSS 安装
- **WHEN** 依赖安装完成
- **THEN** TailwindCSS v4 及其 Vite 插件 SHALL 可用
- **AND** Vite 配置中 SHALL 包含 TailwindCSS 插件
- **AND** 全局 CSS 文件 SHALL 导入 TailwindCSS

### Requirement: 开发环境配置
系统 SHALL 提供开发环境配置指南，确保一致的开发体验。

#### Scenario: VS Code 配置
- **WHEN** 开发者使用 VS Code
- **THEN** 系统 SHALL 提供推荐的插件列表
- **AND** 系统 SHALL 提供 settings.json 配置模板

#### Scenario: 代码格式化配置
- **WHEN** 开发者编写代码
- **THEN** Prettier SHALL 自动格式化代码
- **AND** ESLint SHALL 检查代码规范
- **AND** 保存文件时 SHALL 自动触发格式化

### Requirement: 启动验证
系统 SHALL 提供启动验证机制，确保开发服务器正常运行。

#### Scenario: 开发服务器启动
- **WHEN** 执行 `npm run dev`
- **THEN** Vite 开发服务器 SHALL 在 5173 端口启动
- **AND** 控制台 SHALL 显示本地访问地址
- **AND** 服务器 SHALL 在 5 秒内就绪

#### Scenario: 热更新验证
- **WHEN** 开发者修改源代码文件
- **THEN** 浏览器 SHALL 自动刷新
- **AND** 修改 SHALL 在 1 秒内生效
- **AND** 控制台 SHALL 显示 HMR 更新日志

#### Scenario: TailwindCSS 样式验证
- **WHEN** 开发者使用 TailwindCSS 类名
- **THEN** 智能提示 SHALL 显示可用的 Tailwind 类
- **AND** 样式 SHALL 实时编译并生效
- **AND** 开发工具 SHALL 显示生成的 CSS