## 1. Axios 封装

- [x] 1.1 创建 `src/utils/request.ts` - axios 实例封装
- [x] 1.2 配置基础设置（baseURL 为空字符串，timeout 30000ms）
- [x] 1.3 实现请求拦截器（打印请求日志）
- [x] 1.4 实现响应拦截器（处理 code: "success"）
- [x] 1.5 实现业务错误处理（code 不为 "success"）
- [x] 1.6 实现 HTTP 错误处理（4xx/5xx 状态码）
- [x] 1.7 实现网络错误处理（无响应情况）

## 2. 错误码映射

- [x] 2.1 创建错误码映射函数 `getErrorMessageByCode`
- [x] 2.2 映射标准错误码（fail, validate_error, not_found, unauthorized, forbidden）
- [x] 2.3 处理未知错误码（默认"请求失败"）

## 3. API 模块化组织

- [x] 3.1 创建 `src/api/` 目录
- [x] 3.2 创建 `src/api/app.ts` - 应用接口模块
- [x] 3.3 定义 `debugApp` 接口函数
- [x] 3.4 定义 TypeScript 类型

## 4. Vite 代理配置

- [x] 4.1 更新 `vite.config.ts` - 添加 server.proxy 配置
- [x] 4.2 配置 `/apps` 路径代理到 `http://localhost:5000`
- [x] 4.3 重启开发服务器验证代理生效

## 5. 接口调用演示

- [x] 5.1 更新 `src/App.vue` - 添加接口调用逻辑
- [x] 5.2 在 `onMounted` 中调用 `debugApp`
- [x] 5.3 处理接口响应和错误
- [x] 5.4 验证接口调用成功并打印返回内容

## 6. 验证与测试

- [x] 6.1 验证请求拦截器日志输出
- [x] 6.2 验证响应拦截器正确处理成功响应
- [x] 6.3 验证错误码映射正确显示中文提示
- [x] 6.4 验证 CORS 问题通过代理解决

## 7. 文档与规范同步

- [ ] 7.1 将 change spec 同步到 `openspec/specs/api-client/spec.md`
- [ ] 7.2 验证所有文档链接有效
- [ ] 7.3 运行 `openspec validate` 检查变更完整性