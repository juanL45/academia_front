export type UUID = string;
export type ISODateString = string;
export type ISODateTimeString = string;

export interface ReorderItem {
  id: UUID;
  sort_order: number;
}

export interface ApiMessageResponse {
  message?: string;
  detail?: string;
  status?: string;
}