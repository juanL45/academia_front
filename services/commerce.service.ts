import { apiClient } from '@/lib/api-client';
import { buildBearerHeaders } from '@/lib/storage-auth';
import { UUID, ApiMessageResponse } from '@/types/common';
import {
  StripePaymentIntentRequest,
  StripePaymentIntentResponse,
  Coupon,
  CouponValidateResponse,
  Order,
  OrderItem,
  Payment,
} from '@/types/commerce';

function getAuthHeaders(includeJsonContentType = false): Record<string, string> {
  const extra = includeJsonContentType ? { 'Content-Type': 'application/json' } : undefined;
  return buildBearerHeaders(extra) as Record<string, string>;
}

export const commerceService = {
  createStripePaymentIntent: (data: StripePaymentIntentRequest) =>
    apiClient<StripePaymentIntentResponse>('/api/pagos/crear/', {
      method: 'POST',
      headers: getAuthHeaders(true),
      body: JSON.stringify(data),
    }),

  getCoupons: () =>
    apiClient<Coupon[]>('/api/coupons/', {
      headers: getAuthHeaders(),
    }),
  createCoupon: (data: Omit<Coupon, 'id'>) =>
    apiClient<Coupon>('/api/coupons/', {
      method: 'POST',
      headers: getAuthHeaders(true),
      body: JSON.stringify(data),
    }),
  getCoupon: (id: UUID) =>
    apiClient<Coupon>(`/api/coupons/${id}/`, {
      headers: getAuthHeaders(),
    }),
  updateCoupon: (id: UUID, data: Partial<Coupon>) =>
    apiClient<Coupon>(`/api/coupons/${id}/`, {
      method: 'PATCH',
      headers: getAuthHeaders(true),
      body: JSON.stringify(data),
    }),
  deleteCoupon: (id: UUID) =>
    apiClient<void>(`/api/coupons/${id}/`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }),
  validateCoupon: (code: string, course_id?: UUID) =>
    apiClient<CouponValidateResponse>('/api/coupons/validate/', {
      method: 'POST',
      headers: getAuthHeaders(true),
      body: JSON.stringify({ code, course_id }),
    }),
  redeemCoupon: (code: string, course_id?: UUID) =>
    apiClient<ApiMessageResponse>('/api/coupons/redeem/', {
      method: 'POST',
      headers: getAuthHeaders(true),
      body: JSON.stringify({ code, course_id }),
    }),

  getOrders: () =>
    apiClient<Order[]>('/api/orders/', {
      headers: getAuthHeaders(),
    }),
  createOrder: (data: Omit<Order, 'id' | 'order_number' | 'status' | 'paid_at'>) =>
    apiClient<Order>('/api/orders/', {
      method: 'POST',
      headers: getAuthHeaders(true),
      body: JSON.stringify(data),
    }),
  getOrder: (id: UUID) =>
    apiClient<Order>(`/api/orders/${id}/`, {
      headers: getAuthHeaders(),
    }),
  updateOrder: (id: UUID, data: Pick<Order, 'billing_name' | 'billing_doc' | 'notes'>) =>
    apiClient<Order>(`/api/orders/${id}/`, {
      method: 'PATCH',
      headers: getAuthHeaders(true),
      body: JSON.stringify(data),
    }),
  deleteOrder: (id: UUID) =>
    apiClient<void>(`/api/orders/${id}/`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }),
  payOrder: (id: UUID) =>
    apiClient<Order>(`/api/orders/${id}/pay/`, {
      method: 'POST',
      headers: getAuthHeaders(),
    }),

  getOrderItems: () =>
    apiClient<OrderItem[]>('/api/order-items/', {
      headers: getAuthHeaders(),
    }),
  createOrderItem: (data: Omit<OrderItem, 'id'>) =>
    apiClient<OrderItem>('/api/order-items/', {
      method: 'POST',
      headers: getAuthHeaders(true),
      body: JSON.stringify(data),
    }),
  getOrderItem: (id: UUID) =>
    apiClient<OrderItem>(`/api/order-items/${id}/`, {
      headers: getAuthHeaders(),
    }),
  updateOrderItem: (id: UUID, data: Partial<OrderItem>) =>
    apiClient<OrderItem>(`/api/order-items/${id}/`, {
      method: 'PATCH',
      headers: getAuthHeaders(true),
      body: JSON.stringify(data),
    }),
  deleteOrderItem: (id: UUID) =>
    apiClient<void>(`/api/order-items/${id}/`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }),

  getPayments: () =>
    apiClient<Payment[]>('/api/payments/', {
      headers: getAuthHeaders(),
    }),
  createPayment: (data: Omit<Payment, 'id' | 'status' | 'confirmed_at'>) =>
    apiClient<Payment>('/api/payments/', {
      method: 'POST',
      headers: getAuthHeaders(true),
      body: JSON.stringify(data),
    }),
  getPayment: (id: UUID) =>
    apiClient<Payment>(`/api/payments/${id}/`, {
      headers: getAuthHeaders(),
    }),
  updatePayment: (id: UUID, data: Partial<Payment>) =>
    apiClient<Payment>(`/api/payments/${id}/`, {
      method: 'PATCH',
      headers: getAuthHeaders(true),
      body: JSON.stringify(data),
    }),
  deletePayment: (id: UUID) =>
    apiClient<void>(`/api/payments/${id}/`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    }),
  confirmPayment: (
    id: UUID,
    data?: Pick<Payment, 'provider_ref' | 'receipt_url' | 'invoice_number' | 'raw_response'>
  ) =>
    apiClient<Payment>(`/api/payments/${id}/confirm/`, {
      method: 'POST',
      headers: getAuthHeaders(true),
      body: JSON.stringify(data || {}),
    }),
  cancelPayment: (id: UUID) =>
    apiClient<Payment>(`/api/payments/${id}/cancel/`, {
      method: 'POST',
      headers: getAuthHeaders(),
    }),
};