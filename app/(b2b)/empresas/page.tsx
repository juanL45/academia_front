'use client';

import React, { useState } from 'react';
import {
  useCompanies,
  useCreateCompany,
  useCompanyMembers,
  useAddCompanyMember,
  useCompanyPrograms,
  useCreateCompanyProgram,
  useProgramCourses,
  useCreateProgramCourse,
} from '@/hooks/useB2B';
import { useCourses } from '@/hooks/useCatalog';
import { DataTable } from '@/components/admin/DataTable';
import { UUID } from '@/types/common';

export default function B2BPortalPage() {
  const { data: companies = [], isLoading: loadingCompanies } = useCompanies();
  const { data: programs = [], isLoading: loadingPrograms } = useCompanyPrograms();
  const { data: programCourses = [], isLoading: loadingProgramCourses } = useProgramCourses();
  const { data: courses = [] } = useCourses();

  const createCompany = useCreateCompany();
  const createProgram = useCreateCompanyProgram();
  const createProgramCourse = useCreateProgramCourse();

  const [selectedCompanyId, setSelectedCompanyId] = useState<UUID | ''>('');
  const { data: members = [], isLoading: loadingMembers } = useCompanyMembers(
    selectedCompanyId as UUID
  );
  const addMember = useAddCompanyMember(selectedCompanyId as UUID);

  // Company form state
  const [legalName, setLegalName] = useState('');
  const [ruc, setRuc] = useState('');
  const [contactEmail, setContactEmail] = useState('');

  // Member form state
  const [memberUserId, setMemberUserId] = useState('');
  const [memberRole, setMemberRole] = useState('member');
  const [memberJobTitle, setMemberJobTitle] = useState('');
  const [memberArea, setMemberArea] = useState('');

  // Program form state
  const [programName, setProgramName] = useState('');
  const [programAmount, setProgramAmount] = useState('');

  // Program course assignment state
  const [assignProgramId, setAssignProgramId] = useState('');
  const [assignCourseId, setAssignCourseId] = useState('');
  const [assignSeats, setAssignSeats] = useState(10);

  const activeCompanyId = selectedCompanyId || companies[0]?.id || '';

  const handleCreateCompany = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!legalName.trim()) return;
    const created = await createCompany.mutateAsync({
      legal_name: legalName.trim(),
      ruc: ruc.trim() || undefined,
      contact_email: contactEmail.trim() || undefined,
      is_active: true,
    });
    setLegalName('');
    setRuc('');
    setContactEmail('');
    setSelectedCompanyId(created.id);
  };

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCompanyId || !memberUserId.trim()) return;
    await addMember.mutateAsync({
      user: memberUserId.trim(),
      role: memberRole,
      job_title: memberJobTitle || undefined,
      area: memberArea || undefined,
    });
    setMemberUserId('');
    setMemberJobTitle('');
    setMemberArea('');
  };

  const handleCreateProgram = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCompanyId || !programName.trim()) return;
    await createProgram.mutateAsync({
      company: activeCompanyId,
      name: programName.trim(),
      total_amount: programAmount ? Number(programAmount) : undefined,
      status: 'activo',
    });
    setProgramName('');
    setProgramAmount('');
  };

  const handleAssignCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!assignProgramId || !assignCourseId) return;
    await createProgramCourse.mutateAsync({
      program: assignProgramId,
      course: assignCourseId,
      seats: Number(assignSeats),
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Portal Corporativo B2B</h1>
          <p className="text-sm text-slate-600">
            Administra empresas, colaboradores, programas corporativos y cupos de cursos
          </p>
        </div>

        <select
          value={activeCompanyId}
          onChange={(e) => setSelectedCompanyId(e.target.value)}
          className="border border-slate-300 rounded-lg px-4 py-2 text-sm bg-white"
        >
          <option value="">Seleccionar empresa...</option>
          {companies.map((c) => (
            <option key={c.id} value={c.id}>
              {c.legal_name}
            </option>
          ))}
        </select>
      </div>

      {/* Create Company + Companies Table */}
      <section className="grid lg:grid-cols-3 gap-6 items-start">
        <form
          onSubmit={handleCreateCompany}
          className="bg-white p-6 rounded-xl border border-slate-200 space-y-4"
        >
          <h2 className="text-base font-bold text-slate-900">Registrar Empresa</h2>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Razón Social *
            </label>
            <input
              required
              value={legalName}
              onChange={(e) => setLegalName(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">RUC / Identificación</label>
            <input
              value={ruc}
              onChange={(e) => setRuc(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Correo de Contacto</label>
            <input
              type="email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            disabled={createCompany.isPending}
            className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg"
          >
            Crear Empresa
          </button>
        </form>

        <div className="lg:col-span-2">
          <DataTable
            title="Empresas Registradas"
            data={companies}
            isLoading={loadingCompanies}
            searchField="legal_name"
            columns={[
              { key: 'legal_name', header: 'Razón Social' },
              { key: 'ruc', header: 'RUC' },
              { key: 'contact_email', header: 'Contacto' },
              {
                key: 'is_active',
                header: 'Estado',
                render: (c) => (c.is_active !== false ? 'Activa' : 'Inactiva'),
              },
            ]}
          />
        </div>
      </section>

      {/* Members Management */}
      {activeCompanyId && (
        <section className="grid lg:grid-cols-3 gap-6 items-start">
          <form
            onSubmit={handleAddMember}
            className="bg-white p-6 rounded-xl border border-slate-200 space-y-4"
          >
            <h2 className="text-base font-bold text-slate-900">Agregar Miembro a Empresa</h2>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">ID Usuario (UUID) *</label>
              <input
                required
                value={memberUserId}
                onChange={(e) => setMemberUserId(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Rol</label>
              <input
                value={memberRole}
                onChange={(e) => setMemberRole(e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Cargo</label>
                <input
                  value={memberJobTitle}
                  onChange={(e) => setMemberJobTitle(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Área</label>
                <input
                  value={memberArea}
                  onChange={(e) => setMemberArea(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={addMember.isPending}
              className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg"
            >
              Agregar Miembro
            </button>
          </form>

          <div className="lg:col-span-2">
            <DataTable
              title="Miembros de la Empresa"
              data={members.map((m, i) => ({ ...m, id: m.user || i }))}
              isLoading={loadingMembers}
              columns={[
                { key: 'user', header: 'Usuario' },
                { key: 'role', header: 'Rol' },
                { key: 'job_title', header: 'Cargo' },
                { key: 'area', header: 'Área' },
              ]}
            />
          </div>
        </section>
      )}

      {/* Corporate Programs & Program Courses */}
      <section className="grid lg:grid-cols-2 gap-6 items-start">
        <div className="space-y-4">
          <form
            onSubmit={handleCreateProgram}
            className="bg-white p-6 rounded-xl border border-slate-200 space-y-4"
          >
            <h2 className="text-base font-bold text-slate-900">Nuevo Programa Corporativo</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Nombre *</label>
                <input
                  required
                  value={programName}
                  onChange={(e) => setProgramName(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Monto Total</label>
                <input
                  type="number"
                  step="0.01"
                  value={programAmount}
                  onChange={(e) => setProgramAmount(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={!activeCompanyId || createProgram.isPending}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg"
            >
              Crear Programa
            </button>
          </form>

          <DataTable
            title="Programas Corporativos"
            data={programs}
            isLoading={loadingPrograms}
            searchField="name"
            columns={[
              { key: 'name', header: 'Programa' },
              { key: 'status', header: 'Estado' },
              { key: 'total_amount', header: 'Monto' },
            ]}
          />
        </div>

        <div className="space-y-4">
          <form
            onSubmit={handleAssignCourse}
            className="bg-white p-6 rounded-xl border border-slate-200 space-y-4"
          >
            <h2 className="text-base font-bold text-slate-900">Asignar Curso a Programa</h2>
            <div className="grid sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Programa *</label>
                <select
                  required
                  value={assignProgramId}
                  onChange={(e) => setAssignProgramId(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                >
                  <option value="">Seleccione...</option>
                  {programs.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Curso *</label>
                <select
                  required
                  value={assignCourseId}
                  onChange={(e) => setAssignCourseId(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                >
                  <option value="">Seleccione...</option>
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Cupos</label>
                <input
                  type="number"
                  min={1}
                  value={assignSeats}
                  onChange={(e) => setAssignSeats(Number(e.target.value))}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              </div>
            </div>
            <button
              type="submit"
              disabled={createProgramCourse.isPending}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg"
            >
              Asignar Cupos
            </button>
          </form>

          <DataTable
            title="Cursos Asignados a Programas"
            data={programCourses.map((pc, i) => ({
              ...pc,
              id: `${pc.program}-${pc.course}-${i}`,
            }))}
            isLoading={loadingProgramCourses}
            columns={[
              { key: 'program', header: 'Programa' },
              { key: 'course', header: 'Curso' },
              { key: 'seats', header: 'Cupos' },
            ]}
          />
        </div>
      </section>
    </div>
  );
}