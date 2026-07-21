import axios, { type AxiosInstance, type AxiosResponse, type InternalAxiosRequestConfig } from "axios";
import { Message } from "@arco-design/web-vue";
import type { BaseResponse } from "../base/types";

// 创建 axios 实例
const axiosInstance: AxiosInstance = axios.create({
  baseURL: "/api", // 使用相对路径，让 Vite 代理处理 /api 请求
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

// 请求拦截器
axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // 开发环境打印请求信息
    console.log(`[Request] ${config.method?.toUpperCase()} ${config.url}`, config.params || config.data);
    return config;
  },
  (error) => {
    console.error("[Request Error]", error);
    Message.error("请求发送失败");
    return Promise.reject(error);
  }
);

// 响应拦截器
axiosInstance.interceptors.response.use(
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
      Message.error(errorMsg);
      return Promise.reject(new Error(errorMsg));
    }
    
    // 返回完整响应，保持 BaseResponse 结构
    return response.data;
  },
  (error) => {
    // HTTP 错误处理
    if (error.response) {
      const { status, data } = error.response;
      console.error(`[HTTP Error ${status}]`, data);
      
      let errorMsg = "请求失败";
      switch (status) {
        case 400:
          errorMsg = "请求参数错误";
          break;
        case 401:
          errorMsg = "未授权，请重新登录";
          break;
        case 403:
          errorMsg = "禁止访问";
          break;
        case 404:
          errorMsg = "资源未找到";
          break;
        case 500:
          errorMsg = "服务器内部错误";
          break;
        default:
          errorMsg = `请求失败 (${status})`;
      }
      Message.error(errorMsg);
      return Promise.reject(new Error(errorMsg));
    }
    
    if (error.request) {
      console.error("[Network Error]", error.request);
      Message.error("网络请求失败，请检查网络连接");
      return Promise.reject(new Error("网络请求失败，请检查网络连接"));
    }
    
    console.error("[Error]", error.message);
    Message.error("请求发生错误");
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

// 封装请求方法，返回 BaseResponse<T>
const request = {
  get: <T = unknown>(url: string, config?: Record<string, unknown>) => {
    return axiosInstance.get<unknown, BaseResponse<T>>(url, config);
  },
  post: <T = unknown>(url: string, data?: unknown, config?: Record<string, unknown>) => {
    return axiosInstance.post<unknown, BaseResponse<T>>(url, data, config);
  },
  put: <T = unknown>(url: string, data?: unknown, config?: Record<string, unknown>) => {
    return axiosInstance.put<unknown, BaseResponse<T>>(url, data, config);
  },
  delete: <T = unknown>(url: string, config?: Record<string, unknown>) => {
    return axiosInstance.delete<unknown, BaseResponse<T>>(url, config);
  },
};

export default request;