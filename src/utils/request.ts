import axios, { type AxiosInstance, type AxiosResponse, type InternalAxiosRequestConfig } from "axios";

// 创建 axios 实例
const request: AxiosInstance = axios.create({
  baseURL: "/api", // 使用相对路径，让 Vite 代理处理 /api 请求
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

// 请求拦截器
request.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // 开发环境打印请求信息
    console.log(`[Request] ${config.method?.toUpperCase()} ${config.url}`, config.params || config.data);
    return config;
  },
  (error) => {
    console.error("[Request Error]", error);
    return Promise.reject(error);
  }
);

// 响应拦截器
request.interceptors.response.use(
  (response: AxiosResponse) => {
    const { data } = response;
    
    // 开发环境打印响应信息
    console.log(`[Response] ${response.config.url}`, data);
    
    // 统一响应格式处理
    // code 为 "success" 表示成功，其他为错误
    if (data.code !== "success") {
      // 业务错误
      const errorMsg = data.message || getErrorMessageByCode(data.code);
      console.error(`[Business Error] ${errorMsg}`, data);
      return Promise.reject(new Error(errorMsg));
    }
    
    // 返回 data 字段，简化调用
    return data.data;
  },
  (error) => {
    // HTTP 错误处理
    if (error.response) {
      const { status, data } = error.response;
      console.error(`[HTTP Error ${status}]`, data);
      
      switch (status) {
        case 400:
          return Promise.reject(new Error("请求参数错误"));
        case 500:
          return Promise.reject(new Error("服务器内部错误"));
        default:
          return Promise.reject(new Error(`请求失败 (${status})`));
      }
    }
    
    if (error.request) {
      console.error("[Network Error]", error.request);
      return Promise.reject(new Error("网络请求失败，请检查网络连接"));
    }
    
    console.error("[Error]", error.message);
    return Promise.reject(error);
  }
);


// 根据错误码获取错误信息
function getErrorMessageByCode(code: string): string {
  const errorMap: Record<string, string> = {
    fail: "请求失败",
    validate_error: "请求参数验证失败",
    not_found: "资源未找到",
    unauthorized: "未授权",
    forbidden: "禁止访问",
  };
  return errorMap[code] || "请求失败";
}

export default request;
