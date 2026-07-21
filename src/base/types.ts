// API 基础类型定义

/**
 * 基础响应类型
 * @template T - data 字段的数据类型
 */
export interface BaseResponse<T = unknown> {
  code: string
  message: string
  data: T
}

export type BasePaginatiorResponse<T> = BaseResponse<{
 list: Array<T>;
 paginator: {
    total_page: number;
    total_record: number;
    current_page: number;
    page_size: number;
 }
}>