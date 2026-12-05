'use client';

import React, { useState } from 'react';
import { useCoupons, useCreateCoupon } from '@/hooks/useCommerce';
import { DataTable } from '@/components/admin/DataTable';
import { CouponType } from '@/types/commerce';

export default function AdminCouponsPage() {
  const { data: coupons = [], isLoading } = useCoupons();
  const createCoupon = useCreateCoupon();

  const [code, setCode] = useState('');
  const [type, setType] = useState<CouponType>('porcentaje');
  const [value, setValue] = useState(10);
  const [maxUses, setMaxUses] = useState(50);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;
    await createCoupon.mutateAsync({
      code: code.trim().toUpperCase(),
      type,
      value,
      max_uses: maxUses,
      is_active: true,
    });
    setCode('');
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleCreate}
        className="bg-white p-4 rounded-xl border grid sm:grid-cols-5 gap-3 items-end"
      >
        <div>
          <label className="block text-xs font-medium mb-1">Código *</label>
          <input
            required
            placeholder="PROMO2026"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 text-sm uppercase"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Tipo</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as CouponType)}
            className="w-full border rounded-lg px-3 py-2 text-sm"
          >
            <option value="porcentaje">Porcentaje (%)</option>
            <option value="monto_fijo">Monto Fijo ($)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Valor *</label>
          <input
            type="number"
            required
            value={value}
            onChange={(e) => setValue(Number(e.target.value))}
            className="w-full border rounded-lg px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-medium mb-1">Usos Máx</label>
          <input
            type="number"
            value={maxUses}
            onChange={(e) => setMaxUses(Number(e.target.value))}
            className="w-full border rounded-lg px-3 py-2 text-sm"
          />
        </div>
        <button
          type="submit"
          className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg"
        >
          Crear Cupón
        </button>
      </form>

      <DataTable
        title="Cupones de Descuento"
        data={coupons}
        isLoading={isLoading}
        searchField="code"
        columns={[
          { key: 'code', header: 'Código' },
          { key: 'type', header: 'Tipo' },
          { key: 'value', header: 'Valor' },
          {
            key: 'used_count',
            header: 'Usos',
            render: (c) => `${c.used_count ?? 0} / ${c.max_uses ?? '∞'}`,
          },
          {
            key: 'is_active',
            header: 'Estado',
            render: (c) => (c.is_active !== false ? 'Activo' : 'Inactivo'),
          },
        ]}
      />
    </div>
  );
}