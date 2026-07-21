i ## ADDED Requirements

### Requirement: Axios 实例封装
系统 SHALL 提供统一的 axios 实例封装，集中管理 HTTP 请求配置。

#### Scenario: 基础配置
- **WHEN** 创建 axios 实例
- **THEN** 系统 SHALL 配置基础 URL 为 "/api"（使用相对路径配合 Vite 代理）
- **AND** 超时时间 SHALL 设置为 30000ms
- **AND** 默认 Content-Type SHALL 为 application/json

#### Scenario: 请求拦截器
- **WHEN** 发起 HTTP 请求
- **THEN** 系统 SHALL 在请求拦截器中打印请求日志（开发环境）
- **AND** 日志 SHALL 包含请求方法、URL 和参数

#### Scenario: 响应拦截器 - 成功处理
- **WHEN** 收到 HTTP 响应且 code 为 "success"
- **THEN** 系统 SHALL 打印响应日志
- **AND** 直接返回 data 字段内容给调用方

#### Scenario: 响应拦截器 - 业务错误处理
- **WHEN** 收到 HTTP 响应且 code 不为 "success"
- **THEN** 系统 SHALL 识别具体错误码（fail, validate_error, not_found, unauthorized, forbidden）
- **AND** 根据错误码映射为中文错误信息
- **AND** 系统 SHALL 使用 Arco Design `Message.error()` 显示错误提示
- **AND** 抛出异常供调用方捕获

#### Scenario: 响应拦截器 - HTTP 错误处理
- **WHEN** 收到 HTTP 错误响应（4xx/5xx）
- **THEN** 系统 SHALL 根据状态码分类处理
- **AND** 400 状态码 SHALL 提示"请求参数错误"
- **AND** 401 状态码 SHALL 提示"未授权，请重新登录"
- **AND** 403 状态码 SHALL 提示"禁止访问"
- **AND** 404 状态码 SHALL 提示"资源未找到"
- **AND** 500 状态码 SHALL 提示"服务器内部错误"
- **AND** 系统 SHALL 使用 Arco Design `Message.error()` 显示错误提示

#### Scenario: 响应拦截器 - 网络错误处理
- **WHEN** 请求无法到达服务器（无响应）
- **THEN** 系统 SHALL 提示"网络请求失败，请检查网络连接"
- **AND** 系统 SHALL 使用 Arco Design `Message.error()` 显示错误提示

#### Scenario: 请求拦截器错误处理
- **WHEN** 请求发送失败
- **THEN** 系统 SHALL 使用 Arco Design `Message.error()` 显示"请求发送失败"提示

### Requirement: 错误码映射
系统 SHALL 提供错误码到错误信息的映射机制，统一错误提示。

#### Scenario: 标准错误码映射
- **WHEN** 响应 code 为已知错误码
- **THEN** 系统 SHALL 按以下规则映射：
  - "fail" → "请求失败"
  - "validate_error" → "请求参数验证失败"
  - "not_found" → "资源未找到"
  - "unauthorized" → "未授权"
  - "forbidden" → "禁止访问"

#### Scenario: 未知错误码处理
- **WHEN** 响应 code 为未知错误码
- **THEN** 系统 SHALL 使用默认错误信息"请求失败"

### Requirement: API 类型定义
系统 SHALL 提供统一的类型定义机制，确保 API 请求和响应的类型安全。

#### Scenario: 基础类型目录结构
- **WHEN** 组织 API 类型文件
- **THEN** 系统 SHALL 创建 `src/base/` 目录存放公用类型
- **AND** 基础响应类型 SHALL 定义在 `src/base/types.ts`
- **AND** 各 API 模块 SHALL 从 `../base/types` 导入公用类型

#### Scenario: 基础响应类型封装
- **WHEN** 封装请求库
- **THEN** 系统 SHALL 在 `request.ts` 中定义并使用 `BaseResponse<T>` 泛型接口
- **AND** 接口 SHALL 包含 code、message、data 字段
- **AND** BaseResponse SHALL 在响应拦截器中自动解包，直接返回 data 字段

#### Scenario: 请求参数类型
- **WHEN** 定义 API 请求参数
- **THEN** 系统 SHALL 定义独立的参数接口（如 `DebugAppParams`）
- **AND** 可选参数 SHALL 使用 `?` 标记
- **AND** 接口 SHALL 导出供外部使用

#### Scenario: URL 路径参数处理
- **WHEN** API 需要路径参数（如 appId）
- **THEN** 系统 SHALL 将路径参数拼接到 URL 中（如 `/apps/${appId}/debug`）
- **AND** 路径参数 SHALL 从入参对象中解构获取

#### Scenario: 请求体参数处理
- **WHEN** API 需要请求体参数
- **THEN** 系统 SHALL 将非路径参数作为请求体对象传递
- **AND** 请求体对象 SHALL 只包含需要放在 body 中的字段

#### Scenario: 响应数据类型
- **WHEN** 定义 API 响应数据
- **THEN** 系统 SHALL 仅定义 data 字段的类型接口（如 `DebugAppData`）
- **AND** 接口 SHALL 根据实际 API 定义字段（如 `content` 字段）
- **AND** 类型接口 SHALL 导出供外部使用

#### Scenario: 分页响应类型
- **WHEN** 定义分页列表接口
- **THEN** 系统 SHALL 定义 `BasePaginatiorResponse<T>` 类型
- **AND** 类型 SHALL 使用 `BaseResponse` 包装分页数据结构
- **AND** 分页数据 SHALL 包含 list 数组和 paginator 对象
- **AND** paginator SHALL 包含 total_page、total_record、current_page、page_size 字段

#### Scenario: 泛型请求方法
- **WHEN** 调用 POST 请求
- **THEN** 系统 SHALL 使用 `request.post<DataType>('url', data)` 形式
- **AND** 封装方法 SHALL 内部将类型转换为 `BaseResponse<DataType>`
- **AND** 方法 SHALL 返回 Promise<BaseResponse<DataType>>
- **AND** 调用方 SHOULD 显式声明返回类型为 `Promise<BaseResponse<DataType>>`

### Requirement: API 模块化组织
系统 SHALL 按业务模块组织 API 接口定义，便于管理和维护。

#### Scenario: 模块接口文件
- **WHEN** 定义新的 API 接口
- **THEN** 系统 SHALL 在 `src/api/{模块}.ts` 中定义
- **AND** 每个接口 SHALL 导出独立函数
- **AND** 接口函数 SHALL 使用封装后的 request 实例

#### Scenario: 接口函数签名
- **WHEN** 调用 API 接口函数
- **THEN** 函数参数 SHALL 与后端接口定义一致
- **AND** 函数返回值 SHALL 为 Promise 类型
- **AND** TypeScript 类型 SHALL 明确定义

### Requirement: Vite 代理配置
系统 SHALL 配置 Vite 开发服务器代理，解决开发环境 CORS 问题。

#### Scenario: 代理配置
- **WHEN** 发起以 `/api` 开头的请求
- **THEN** Vite 开发服务器 SHALL 将请求代理到 `http://localhost:5000`
- **AND** 请求路径 SHALL 去掉 `/api` 前缀（rewrite 处理）
- **AND** 浏览器 SHALL 看到同域请求，避免 CORS 限制
