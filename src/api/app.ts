import request from '../utils/request'

// debugApp 入参类型
export interface DebugAppParams {
  appId: string
  query: string
}

export interface DebugAppData {
  content: string
}

// 调试应用 - 返回 Promise<BaseResponse<DebugAppData>>
// appId 拼接在 URL 路径中，query 放在 body 中
export const debugApp = (data: DebugAppParams) => {
  const { appId, query } = data
  return request.post<DebugAppData>(`/apps/${appId}/debug`, { query })
}
