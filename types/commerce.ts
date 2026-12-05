import { UUID, ISODateTimeString } from './common';

export interface StripePaymentIntentRequest {
  monto: number; // in cents
  moneda?: string; // default "usd"
}

export interface StripePaymentIntentResponse {
  status: string;
  client_secret: string;
  payment_intent_id: string;
  usuario: unknown;
}

export type CouponType = 'porcentaje' | 'monto_fijo';

export interface Coupon {
  id: UUID;
  code: string;
  type: CouponType;
  value: number | string;
  course?: UUID | null;
  max_uses?: number;
  used_count?: number;
  valid_from?: ISODateTimeString;
  valid_until?: ISODateTimeString;
  is_active?: boolean;
}

export interface CouponValidateResponse {
  valid: boolean;
  detail: string;
  coupon: Coupon;
}

export interface Order {
  id: UUID;
  order_number?: string;
  company?: UUID | null;
  program?: UUID | null;
  coupon?: UUID | null;
  subtotal?: number | string;
  discount?: number | string;
  total?: number | string;
  currency?: string;
  billing_name?: string;
  billing_doc?: string;
  notes?: string;
  status?: string;
  paid_at?: ISODateTimeString | null;
}

export interface OrderItem {
  id: UUID;
  order: UUID;
  course: UUID;
  edition?: UUID | null;
  quantity: number;
  unit_price: number | string;
}

export interface Payment {
  id: UUID;
  order: UUID;
  provider: string;
  amount: number | string;
  currency?: string;
  provider_ref?: string;
  receipt_url?: string;
  invoice_number?: string;
  raw_response?: unknown;
  status?: string;
  confirmed_at?: ISODateTimeString | null;
}