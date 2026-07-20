## Context

当前项目是一个基于 Vue 3 + TypeScript + Vite 的前端项目，使用 TailwindCSS 作为 CSS 框架。团队成员在初始化开发环境时面临以下问题：

- 缺乏标准化的环境检查流程
- 没有统一的开发环境配置指南
- 新成员 onboarding 耗时较长
- 开发工具配置不一致导致代码风格差异

本项目初始化规范旨在解决这些问题，建立标准化的初始化流程。

## Goals / Non-Goals

**Goals:**
- 建立清晰的 4 步初始化流程：环境检查 → 依赖安装 → 开发配置 → 启动验证
- 提供可执行的检查清单，确保每个环节都有明确的验证标准
- 生成 `DEVELOPMENT.md` 作为开发入口文档
- 优化 TailwindCSS 开发体验（智能提示、热更新）

**Non-Goals:**
- 不涉及后端服务或数据库的初始化
- 不修改现有的代码结构或业务逻辑
- 不引入新的构建工具或框架

## Decisions

### 1. 使用 Markdown 文档而非脚本自动化

**决策:** 优先使用文档化的检查清单，而非完全自动化的脚本。

**理由:**
- 文档更灵活，开发者可以根据实际情况调整
- 减少维护自动化脚本的负担
- 教育和引导开发者理解每个步骤的目的

**替代方案考虑:** 使用 `npm run init` 脚本自动化整个流程。放弃原因：环境差异大，脚本难以覆盖所有场景。

### 2. 使用 VS Code 作为推荐的 IDE

**决策:** 重点支持 VS Code，提供 `.vscode/settings.json` 和插件推荐。

**理由:**
- 团队主要使用 VS Code
- VS Code 对 Vue + TypeScript + TailwindCSS 支持最好
- 配置可共享，易于统一团队规范

### 3. 保留现有的代码格式化配置

**决策:** 检查并完善现有的 Prettier 和 ESLint 配置，而非重新创建。

**理由:**
- 项目已存在基础配置，避免重复工作
- 保持向后兼容，不影响现有开发者

### 4. 使用 `npm` 作为包管理器

**决策:** 继续使用 npm，不考虑迁移到 pnpm 或 yarn。

**理由:**
- 项目已使用 npm，切换成本高
- npm 在团队中最熟悉

### 5. TailwindCSS v4 配置方式

**决策:** 使用 TailwindCSS v4 的新配置方式，通过 CSS 导入和 Vite 插件。

**技术细节:**
- **v4 变化**: 不再需要 `tailwind.config.js`，配置迁移到 CSS 中的 `@theme` 块
- **安装依赖**: `@tailwindcss/vite` 作为 Vite 插件
- **CSS 导入**: 在全局 CSS 文件中使用 `@import "tailwindcss"`
- **主题配置**: 使用 `@theme` 块定义自定义颜色、字体等

**配置步骤:**
1. 安装 `@tailwindcss/vite`: `npm install -D @tailwindcss/vite`
2. 修改 `vite.config.ts` 添加 `tailwindcss()` 插件
3. 在 `src/style.css` 顶部添加 `@import "tailwindcss"`
4. （可选）使用 `@theme` 块自定义主题

**替代方案考虑:** 继续使用 TailwindCSS v3 的配置方式。放弃原因：v4 是项目已安装的版本，且 v4 性能更好、配置更简洁。

## Risks / Trade-offs

| 风险 | 缓解措施 |
|------|---------|
| 文档过时 | 在 `tasks.md` 中添加文档维护任务，变更配置时同步更新 |
| 开发者不遵循流程 | 在 README 中强调初始化流程的重要性，Code Review 时检查 |
| VS Code 配置与其他 IDE 冲突 | 明确说明 VS Code 配置为"推荐"而非"强制" |
| TailwindCSS 智能提示需要额外插件 | 在 DEVELOPMENT.md 中明确列出必需和推荐的插件 |

## Migration Plan

本项目为新增规范，无迁移成本：

1. 创建 `DEVELOPMENT.md` 文档
2. 更新 `README.md` 添加初始化指引链接
3. 可选：创建 `.vscode/extensions.json` 推荐插件

回滚策略：删除新增文档即可，不影响现有代码。

## Open Questions

1. 是否需要添加 Git 钩子配置（如 husky + lint-staged）？
2. 是否需要提供 Docker 开发环境选项？
3. 是否需要在 CI 中验证初始化流程？