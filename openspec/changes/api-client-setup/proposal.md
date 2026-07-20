## Why

前端需要与后端 API 进行通信，直接使用 axios 会导致代码分散、错误处理不一致、响应格式解析重复。通过建立统一的 API 客户端规范，可以封装请求拦截、响应处理、错误码转换等通用逻辑，让业务代码专注于数据调用而非 HTTP 细节。

## What Changes

- **新增 API 客户端规范** (`specs/api-client/spec.md`)
  - 定义 axios 封装标准（拦截器、超时、重试）
  - 规范响应格式处理（code: success/fail/validate_error）
  - 明确错误码映射和错误信息转换规则

- **创建 HTTP 请求基础设施**
  - `src/utils/request.ts` - axios 实例封装
  - `src/api/` 目录 - 按模块组织 API 接口
  - 统一错误处理和日志输出

- **实现应用调试接口**
  - `src/api/app.ts` - 应用相关接口定义
  - 在 `App.vue` 中演示接口调用

## Capabilities

### New Capabilities
- `api-client`: HTTP 客户端封装规范，涵盖请求拦截、响应处理、错误码映射、接口模块化组织

### Modified Capabilities
<!-- 无现有 spec 需要修改 -->

## Impact

- **开发体验**: 业务代码通过简单函数调用即可使用 API，无需处理 HTTP 细节
- **一致性**: 所有 API 请求遵循统一的错误处理和响应格式
- **可维护性**: 接口按模块组织，便于管理和扩展
- **无破坏性变更**: 新增基础设施，不影响现有代码