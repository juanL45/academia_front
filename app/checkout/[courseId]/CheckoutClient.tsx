'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { loadStripe } from '@stripe/stripe-js';
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements,
} from '@stripe/react-stripe-js';
import { useCourse } from '@/hooks/useCatalog';
import {
  useValidateCoupon,
  useCreateOrder,
  useCreateOrderItem,
  useCreateStripePaymentIntent,
  useCreatePayment,
  useConfirmPayment,
  usePayOrder,
} from '@/hooks/useCommerce';
import { useCreateEnrollment } from '@/hooks/useEnrollments';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '');

function StripePaymentForm({
  orderId,
  paymentId,
  courseId,
}: {
  orderId: string;
  paymentId: string;
  courseId: string;
}) {
  const stripe = useStripe();
  const elements = useElements();
  const router = useRouter();
  const [error, setError] = useState('');
  const [processing, setProcessing] = useState(false);

  const confirmPayment = useConfirmPayment();
  const payOrder = usePayOrder();
  const createEnrollment = useCreateEnrollment();

  const handleConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setProcessing(true);
    setError('');

    const { error: stripeError, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: 'if_required',
    });

    if (stripeError) {
      setError(stripeError.message || 'Error al procesar el pago.');
      setProcessing(false);
      return;
    }

    if (paymentIntent?.status === 'succeeded') {
      await confirmPayment.mutateAsync({
        id: paymentId,
        data: { provider_ref: paymentIntent.id },
      });
      await payOrder.mutateAsync(orderId);
      await createEnrollment.mutateAsync({ course: courseId });
      router.push(`/aula/${courseId}`);
    }
  };

  return (
    <form onSubmit={handleConfirm} className="space-y-4">
      <PaymentElement />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={!stripe || processing}
        className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg"
      >
        {processing ? 'Procesando pago...' : 'Confirmar Pago'}
      </button>
    </form>
  );
}

export default function CheckoutClient({ courseId: propCourseId }: { courseId?: string }) {
  const params = useParams<{ courseId: string }>();
  const courseId = propCourseId || params.courseId;
  const { data: course, isLoading } = useCourse(courseId);

  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponId, setCouponId] = useState<string | undefined>();
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [orderId, setOrderId] = useState<string>('');
  const [paymentId, setPaymentId] = useState<string>('');

  const validateCoupon = useValidateCoupon();
  const createOrder = useCreateOrder();
  const createOrderItem = useCreateOrderItem();
  const createPaymentIntent = useCreateStripePaymentIntent();
  const createPayment = useCreatePayment();

  if (isLoading || !course) return <div className="p-8">Cargando checkout...</div>;

  const subtotal = Number(course.price || 0);
  const total = Math.max(0, subtotal - discount);

  const handleApplyCoupon = async () => {
    const res = await validateCoupon.mutateAsync({ code: couponCode, courseId: course.id });
    if (res.valid) {
      setCouponId(res.coupon.id);
      const val = Number(res.coupon.value);
      setDiscount(res.coupon.type === 'porcentaje' ? (subtotal * val) / 100 : val);
    }
  };

  const handleInitPayment = async () => {
    const order = await createOrder.mutateAsync({
      coupon: couponId,
      subtotal,
      discount,
      total,
      currency: course.currency || 'USD',
    });

    await createOrderItem.mutateAsync({
      order: order.id,
      course: course.id,
      quantity: 1,
      unit_price: subtotal,
    });

    const intent = await createPaymentIntent.mutateAsync({
      monto: Math.round(total * 100),
      moneda: (course.currency || 'usd').toLowerCase(),
    });

    const payment = await createPayment.mutateAsync({
      order: order.id,
      provider: 'stripe',
      amount: total,
      currency: course.currency || 'USD',
      provider_ref: intent.payment_intent_id,
    });

    setOrderId(order.id);
    setPaymentId(payment.id);
    setClientSecret(intent.client_secret);
  };

  return (
    <div className="max-w-xl mx-auto p-6 my-10 bg-white rounded-2xl shadow-sm border space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Checkout: {course.title}</h1>

      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Código de cupón"
          value={couponCode}
          onChange={(e) => setCouponCode(e.target.value)}
          className="flex-1 border rounded-lg px-3 py-2 text-sm"
        />
        <button
          type="button"
          onClick={handleApplyCoupon}
          className="px-4 py-2 bg-slate-800 text-white text-sm rounded-lg"
        >
          Aplicar
        </button>
      </div>

      <div className="border-t pt-4 space-y-1 text-sm">
        <div className="flex justify-between">
          <span>Subtotal:</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-emerald-600">
          <span>Descuento:</span>
          <span>-${discount.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-lg font-bold pt-2 border-t">
          <span>Total a pagar:</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>

      {!clientSecret ? (
        <button
          onClick={handleInitPayment}
          disabled={createOrder.isPending || createPaymentIntent.isPending}
          className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg"
        >
          Continuar al Pago con Tarjeta
        </button>
      ) : (
        <Elements stripe={stripePromise} options={{ clientSecret }}>
          <StripePaymentForm
            orderId={orderId}
            paymentId={paymentId}
            courseId={course.id}
          />
        </Elements>
      )}
    </div>
  );
}