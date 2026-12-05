import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { commerceService } from '@/services';
import { queryKeys } from '@/lib/query-keys';
import { UUID } from '@/types/common';
import { StripePaymentIntentRequest, Coupon, Order, OrderItem, Payment } from '@/types/commerce';

// Stripe
export const useCreateStripePaymentIntent = () =>
  useMutation({
    mutationFn: (data: StripePaymentIntentRequest) =>
      commerceService.createStripePaymentIntent(data),
  });

// Coupons
export const useCoupons = () =>
  useQuery({ queryKey: queryKeys.commerce.coupons, queryFn: commerceService.getCoupons });

export const useCreateCoupon = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Omit<Coupon, 'id'>) => commerceService.createCoupon(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.commerce.coupons }),
  });
};

export const useValidateCoupon = () =>
  useMutation({
    mutationFn: ({ code, courseId }: { code: string; courseId?: UUID }) =>
      commerceService.validateCoupon(code, courseId),
  });

export const useRedeemCoupon = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ code, courseId }: { code: string; courseId?: UUID }) =>
      commerceService.redeemCoupon(code, courseId),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.commerce.coupons }),
  });
};

// Orders
export const useOrders = () =>
  useQuery({ queryKey: queryKeys.commerce.orders, queryFn: commerceService.getOrders });

export const useOrder = (id: UUID) =>
  useQuery({
    queryKey: queryKeys.commerce.order(id),
    queryFn: () => commerceService.getOrder(id),
    enabled: !!id,
  });

export const useCreateOrder = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Omit<Order, 'id' | 'order_number' | 'status' | 'paid_at'>) =>
      commerceService.createOrder(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.commerce.orders }),
  });
};

export const usePayOrder = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: UUID) => commerceService.payOrder(id),
    onSuccess: (_, id) => {
      qc.invalidateQueries({ queryKey: queryKeys.commerce.orders });
      qc.invalidateQueries({ queryKey: queryKeys.commerce.order(id) });
      qc.invalidateQueries({ queryKey: queryKeys.enrollments.all });
    },
  });
};

export const useCreateOrderItem = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Omit<OrderItem, 'id'>) => commerceService.createOrderItem(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.commerce.orderItems });
      qc.invalidateQueries({ queryKey: queryKeys.commerce.orders });
    },
  });
};

// Payments
export const usePayments = () =>
  useQuery({ queryKey: queryKeys.commerce.payments, queryFn: commerceService.getPayments });

export const useCreatePayment = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Omit<Payment, 'id' | 'status' | 'confirmed_at'>) =>
      commerceService.createPayment(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.commerce.payments }),
  });
};

export const useConfirmPayment = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: UUID;
      data?: Pick<Payment, 'provider_ref' | 'receipt_url' | 'invoice_number' | 'raw_response'>;
    }) => commerceService.confirmPayment(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.commerce.payments });
      qc.invalidateQueries({ queryKey: queryKeys.commerce.orders });
    },
  });
};

export const useCancelPayment = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: UUID) => commerceService.cancelPayment(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: queryKeys.commerce.payments }),
  });
};