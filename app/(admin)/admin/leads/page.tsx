'use client';

import { useContactLeads, useToggleContactLeadHandled } from '@/hooks/useCommunityReports';
import { DataTable } from '@/components/admin/DataTable';

export default function AdminContactLeadsPage() {
  const { data: leads = [], isLoading } = useContactLeads({ ordering: '-created_at' });
  const toggleHandled = useToggleContactLeadHandled();

  return (
    <DataTable
      title="Leads de Contacto"
      data={leads}
      isLoading={isLoading}
      searchField="full_name"
      columns={[
        { key: 'full_name', header: 'Nombre' },
        { key: 'email', header: 'Correo' },
        { key: 'phone', header: 'Teléfono' },
        { key: 'company', header: 'Empresa' },
        { key: 'interest', header: 'Interés' },
        {
          key: 'handled',
          header: 'Atendido',
          render: (l) => (
            <span
              className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                l.handled ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
              }`}
            >
              {l.handled ? 'Sí' : 'Pendiente'}
            </span>
          ),
        },
      ]}
      extraActions={(lead) => (
        <button
          onClick={() => toggleHandled.mutate(lead.id)}
          className="text-indigo-600 hover:underline font-medium"
        >
          {lead.handled ? 'Marcar Pendiente' : 'Marcar Atendido'}
        </button>
      )}
    />
  );
}