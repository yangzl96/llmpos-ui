## 1. 环境检查脚本与验证

- [ ] 1.1 创建 `scripts/check-env.js` - Node.js 版本检查脚本
- [ ] 1.2 创建 `scripts/check-env.js` - npm 版本检查功能
- [ ] 1.3 在 `package.json` 中添加 `npm run check` 命令
- [ ] 1.4 测试环境检查脚本在各种 Node 版本下的表现

## 2. 项目规范文档创建

- [ ] 2.1 创建 `openspec/specs/project-init/spec.md` - 正式规范文档
- [ ] 2.2 将 change 中的 spec 内容同步到主 specs 目录
- [ ] 2.3 验证规范文档格式符合 OpenSpec 标准

## 3. 开发指南文档

- [ ] 3.1 创建 `DEVELOPMENT.md` - 快速开始指南
- [ ] 3.2 在 `DEVELOPMENT.md` 中添加环境检查步骤
- [ ] 3.3 在 `DEVELOPMENT.md` 中添加依赖安装说明
- [ ] 3.4 在 `DEVELOPMENT.md` 中添加开发配置指南
- [ ] 3.5 在 `DEVELOPMENT.md` 中添加启动验证检查清单
- [ ] 3.6 在 `DEVELOPMENT.md` 中添加常见问题排查章节

## 4. VS Code 配置

- [ ] 4.1 创建 `.vscode/extensions.json` - 推荐插件列表
- [ ] 4.2 添加 TailwindCSS 智能提示插件推荐
- [ ] 4.3 添加 Vue 和 TypeScript 支持插件推荐
- [ ] 4.4 检查并完善 `.vscode/settings.json` 编辑器配置

## 5. 代码格式化配置检查

- [ ] 5.1 检查 `prettier.config.js` 或 `.prettierrc` 是否存在
- [ ] 5.2 检查 ESLint 配置是否完整
- [ ] 5.3 验证保存时自动格式化配置
- [ ] 5.4 测试格式化功能是否正常工作

## 6. TailwindCSS v4 初始化

- [x] 6.1 安装 `@tailwindcss/vite` 插件 - `npm install -D @tailwindcss/vite`
- [x] 6.2 修改 `vite.config.ts` - 导入并添加 `tailwindcss()` 插件
- [x] 6.3 修改 `src/style.css` - 在顶部添加 `@import "tailwindcss"`
- [ ] 6.4 （可选）在 CSS 中添加 `@theme` 块自定义主题
- [x] 6.5 验证 TailwindCSS 类名在组件中可用
- [x] 6.6 测试开发服务器热更新功能
- [ ] 6.7 安装 VS Code TailwindCSS 智能提示插件
- [ ] 6.8 验证智能提示功能正常工作

## 7. README 更新

- [ ] 7.1 在 `README.md` 中添加开发环境要求说明
- [ ] 7.2 在 `README.md` 中添加 `DEVELOPMENT.md` 链接
- [ ] 7.3 更新项目启动命令说明

## 8. 验证与测试

- [ ] 8.1 执行完整的初始化流程验证
- [ ] 8.2 在干净环境中测试环境检查脚本
- [ ] 8.3 验证所有文档链接有效
- [ ] 8.4 运行 `openspec validate` 检查变更完整性