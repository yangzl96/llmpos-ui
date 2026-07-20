import request from "../utils/request";

/**
 * 应用调试接口
 * @param appId 应用唯一标识符 (UUID)
 * @param query 用户的提问内容
 * @returns AI 生成的回复内容
 */
export function debugApp(appId: string, query: string): Promise<{ content: string }> {
  return request.post(`/apps/${appId}/debug`, { query });
}

/**
 * 应用相关接口集合
 */
export const appApi = {
  debug: debugApp,
};