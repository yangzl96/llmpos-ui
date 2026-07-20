# LLMOps API 接口文档

## 概述

本文档描述了 LLMOps 系统的 API 接口规范。

**基础信息：**
- 接口前缀：无（根路径）
- 数据格式：JSON / Form Data
- 响应格式：统一 JSON 格式

---

## 通用响应格式

### 成功响应

```json
{
  "code": "success",
  "message": "",
  "data": { ... }
}
```

### 错误响应

```json
{
  "code": "fail",
  "message": "错误信息",
  "data": { ... }
}
```

### 验证错误响应

```json
{
  "code": "validate_error",
  "message": "用户的提问是必填",
  "data": {
    "query": ["用户的提问是必填"]
  }
}
```

---

## 接口列表

### 1. 应用调试接口

**URL：** `/apps/{app_id}/debug`

**方法：** `POST`

**Content-Type：** `application/x-www-form-urlencoded` 或 `application/json`

#### 路径参数

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| app_id | UUID | 是 | 应用唯一标识符 |

#### 请求参数

| 参数名 | 类型 | 必填 | 说明 | 限制 |
|--------|------|------|------|------|
| query | string | 是 | 用户的提问内容 | 最大长度 2000 字符 |

#### 请求示例

```bash
curl -X POST "http://localhost:5000/apps/550e8400-e29b-41d4-a716-446655440000/debug" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "query=请介绍一下人工智能的发展历史"
```

#### 响应示例

**成功响应：**

```json
{
  "code": "success",
  "message": "",
  "data": {
    "content": "人工智能（AI）的发展历史可以追溯到20世纪50年代..."
  }
}
```

**验证错误响应：**

```json
{
  "code": "validate_error",
  "message": "用户的提问是必填",
  "data": {
    "query": ["用户的提问是必填"]
  }
}
```

#### 功能说明

该接口用于在指定应用中发起 AI 对话请求。系统会：
1. 验证 `query` 参数是否为空且长度不超过 2000 字符
2. 使用配置的 LLM 模型（当前为 moonshot-v1-auto）处理请求
3. 返回 AI 生成的回复内容

---

## 保留接口（已注释，暂未启用）

以下接口已在路由中定义但当前被注释，暂不可用：

| 接口 | 方法 | 路径 | 说明 |
|------|------|------|------|
| 创建应用 | POST | `/app` | 创建新应用 |
| 获取应用 | GET | `/app/{id}` | 获取应用详情 |
| 更新应用 | POST | `/app/{id}` | 更新应用信息 |
| 删除应用 | POST | `/app/{id}/delete` | 删除应用 |
| 健康检查 | GET | `/ping` | 服务健康检查 |

---

## 错误码说明

| 错误码 | 说明 |
|--------|------|
| success | 请求成功 |
| fail | 请求失败 |
| validate_error | 请求参数验证失败 |
| not_found | 资源未找到 |
| unauthorized | 未授权 |
| forbidden | 禁止访问 |

---

## 更新日志

| 日期 | 版本 | 说明 |
|------|------|------|
| 2026-07-19 | v1.0 | 初始化接口文档，添加 `/apps/{app_id}/debug` 接口 |