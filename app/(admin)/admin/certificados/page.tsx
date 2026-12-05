'use client';

import { useCertificates, useRevokeCertificate } from '@/hooks/useAssessments';
import { DataTable } from '@/components/admin/DataTable';

export default function AdminCertificatesPage() {
  const { data: certificates = [], isLoading } = useCertificates();
  const revokeCertificate = useRevokeCertificate();

  return (
    <DataTable
      title="Certificados Emitidos"
      data={certificates}
      isLoading={isLoading}
      searchField="code"
      columns={[
        { key: 'code', header: 'Código / Folio' },
        { key: 'enrollment', header: 'Inscripción' },
        { key: 'status', header: 'Estado' },
        {
          key: 'issued_at',
          header: 'Emitido',
          render: (c) => (c.issued_at ? new Date(c.issued_at).toLocaleDateString() : '—'),
        },
      ]}
      extraActions={(cert) =>
        cert.status !== 'revocado' ? (
          <button
            onClick={() => {
              const reason = prompt('Motivo de revocación:');
              if (reason) revokeCertificate.mutate({ id: cert.id, reason });
            }}
            className="text-red-600 hover:underline font-medium"
          >
            Revocar
          </button>
        ) : null
      }
    />
  );
}