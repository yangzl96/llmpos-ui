## Context

项目需要与后端 API（`http://localhost:5000`）进行通信。后端接口遵循统一的响应格式：
- 成功：`{ code: "success", data: {...} }`
- 失败：`{ code: "fail" | "validate_error" | ..., message: "..." }`

直接使用 axios 会导致：
1. 每个调用处都需要解析响应格式
2. 错误处理逻辑分散重复
3. 难以统一添加日志、认证等通用逻辑

## Goals / Non-Goals

**Goals:**
- 封装 axios 实例，统一处理请求/响应
- 实现响应格式解析（提取 data，处理错误码）
- 建立错误码映射机制，提供中文错误提示
- 按业务模块组织 API 接口（`src/api/{module}.ts`）
- 配置 Vite 代理解决开发环境 CORS

**Non-Goals:**
- 不实现请求重试机制（当前简单场景不需要）
- 不实现请求缓存（由业务层决定）
- 不涉及认证令牌刷新（当前接口无认证）

## Decisions

### 1. 使用 `/api` 前缀 + Vite 代理

**决策:** 配置 `baseURL: "/api"`，通过 Vite 代理转发到后端，并使用 rewrite 去掉前缀。

**配置:**
```typescript
// vite.config.ts
proxy: {
  '/api': {
    target: 'http://localhost:5000',
    changeOrigin: true,
    rewrite: (path) => path.replace(/^\/api/, ''),
  },
}
```

**理由:**
- 开发环境避免 CORS 问题
- `/api` 前缀清晰标识 API 请求
- rewrite 去掉前缀，后端无需处理 `/api` 路径
- 生产环境可通过 Nginx 统一代理

**替代方案:** 配置环境变量 `VITE_API_BASE_URL`。放弃原因：当前简单场景不需要，Vite 代理足够。

### 2. 响应拦截器直接返回 data

**决策:** 拦截器中检查 `code === "success"`，成功时直接返回 `data.data`。

**理由:**
- 调用方无需关心统一响应格式
- 简化业务代码：`const result = await api()` 而非 `const { data } = await api()`

**风险:** 如果后端格式不一致会出错。缓解：拦截器中打印完整响应日志便于调试。

### 3. 错误码映射表

**决策:** 使用 `Record<string, string>` 映射错误码到中文信息。

**映射规则:**
| 错误码 | 提示信息 |
|--------|---------|
| fail | 请求失败 |
| validate_error | 请求参数验证失败 |
| not_found | 资源未找到 |
| unauthorized | 未授权 |
| forbidden | 禁止访问 |

**理由:** 用户看到中文提示更友好，开发人员看到原始错误码便于排查。

### 4. API 模块化组织

**决策:** 按业务模块创建 `src/api/{module}.ts` 文件。

**示例:**
```
src/api/
├── app.ts      # 应用相关接口
├── user.ts     # 用户相关接口
└── ...
```

**理由:**
- 接口按业务聚合，便于查找
- 模块内部可共享类型定义
- 避免单文件过大

## Risks / Trade-offs

| 风险 | 缓解措施 |
|------|---------|
| 后端响应格式变更 | 拦截器中添加完整响应日志，便于快速定位 |
| 错误码映射不完整 | 提供默认错误信息"请求失败"，并打印原始 code |
| Vite 代理配置遗漏 | 文档中明确需要重启服务器，tasks.md 中标记检查点 |
| 模块划分不明确 | 设计文档约定按后端业务域划分 |

## Migration Plan

新增基础设施，无迁移成本：

1. 创建 `src/utils/request.ts` - axios 封装
2. 创建 `src/api/app.ts` - 应用接口示例
3. 更新 `vite.config.ts` - 添加代理配置
4. 更新 `src/App.vue` - 演示接口调用

回滚策略：删除新增文件，恢复 vite.config.ts 即可。

## Open Questions

1. 是否需要实现请求重试机制？（如网络错误时自动重试3次）
2. 是否需要添加请求防抖/节流工具？
3. 生产环境的代理配置方案？（当前假设使用 Nginx）