'use client';

import {
  useSalesByMonth,
  useCourseStats,
  useCompanyReports,
} from '@/hooks/useCommunityReports';
import { DataTable } from '@/components/admin/DataTable';

export default function AdminReportsPage() {
  const { data: sales = [], isLoading: loadingSales } = useSalesByMonth();
  const { data: courseStats = [], isLoading: loadingStats } = useCourseStats();
  const { data: companyReports = [], isLoading: loadingB2B } = useCompanyReports();

  return (
    <div className="space-y-8">
      <DataTable
        title="Ventas por Mes"
        data={sales.map((s) => ({ ...s, id: s.month }))}
        isLoading={loadingSales}
        columns={[
          { key: 'month', header: 'Mes' },
          { key: 'orders', header: 'Órdenes' },
          {
            key: 'revenue',
            header: 'Ingresos',
            render: (r) => `$${Number(r.revenue).toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
          },
        ]}
      />

      <DataTable
        title="Estadísticas por Curso"
        data={courseStats.map((c) => ({ ...c, id: c.course_id }))}
        isLoading={loadingStats}
        searchField="title"
        columns={[
          { key: 'title', header: 'Curso' },
          { key: 'enrollments', header: 'Inscritos' },
          { key: 'completed', header: 'Completados' },
          {
            key: 'avg_progress',
            header: 'Progreso Promedio',
            render: (r) => `${Number(r.avg_progress).toFixed(1)}%`,
          },
          { key: 'certificates', header: 'Certificados' },
        ]}
      />

      <DataTable
        title="Reporte Corporativo (B2B)"
        data={companyReports.map((b) => ({ ...b, id: `${b.company_id}-${b.course_id}` }))}
        isLoading={loadingB2B}
        searchField="legal_name"
        columns={[
          { key: 'legal_name', header: 'Empresa' },
          { key: 'course', header: 'Curso' },
          { key: 'workers', header: 'Colaboradores' },
          { key: 'approved', header: 'Aprobados' },
          {
            key: 'avg_progress',
            header: 'Progreso Promedio',
            render: (r) => `${Number(r.avg_progress).toFixed(1)}%`,
          },
        ]}
      />
    </div>
  );
}