'use client';

import { useOrders, usePayOrder, usePayments, useConfirmPayment, useCancelPayment } from '@/hooks/useCommerce';
import { DataTable } from '@/components/admin/DataTable';

export default function AdminOrdersPaymentsPage() {
  const { data: orders = [], isLoading: loadingOrders } = useOrders();
  const { data: payments = [], isLoading: loadingPayments } = usePayments();
  const payOrder = usePayOrder();
  const confirmPayment = useConfirmPayment();
  const cancelPayment = useCancelPayment();

  return (
    <div className="space-y-8">
      <DataTable
        title="Órdenes"
        data={orders}
        isLoading={loadingOrders}
        searchField="order_number"
        columns={[
          { key: 'order_number', header: 'N° Orden' },
          { key: 'billing_name', header: 'Facturación' },
          { key: 'total', header: 'Total', render: (o) => `${o.currency || 'USD'} ${o.total}` },
          { key: 'status', header: 'Estado' },
        ]}
        extraActions={(order) =>
          order.status === 'pendiente' ? (
            <button
              onClick={() => payOrder.mutate(order.id)}
              className="text-emerald-600 hover:underline font-medium"
            >
              Marcar Pagada
            </button>
          ) : null
        }
      />

      <DataTable
        title="Pagos"
        data={payments}
        isLoading={loadingPayments}
        searchField="provider_ref"
        columns={[
          { key: 'provider', header: 'Pasarela' },
          { key: 'provider_ref', header: 'Referencia' },
          { key: 'amount', header: 'Monto', render: (p) => `${p.currency || 'USD'} ${p.amount}` },
          { key: 'status', header: 'Estado' },
        ]}
        extraActions={(payment) =>
          payment.status === 'pendiente' ? (
            <>
              <button
                onClick={() => confirmPayment.mutate({ id: payment.id })}
                className="text-emerald-600 hover:underline font-medium"
              >
                Confirmar
              </button>
              <button
                onClick={() => cancelPayment.mutate(payment.id)}
                className="text-amber-600 hover:underline font-medium"
              >
                Cancelar
              </button>
            </>
          ) : null
        }
      />
    </div>
  );
}