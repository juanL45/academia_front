'use client';

import React, { useState } from 'react';
import { useVerifyCertificate } from '@/hooks/useAssessments';

export default function VerifyCertificatePage() {
  const [inputCode, setInputCode] = useState('');
  const [submittedCode, setSubmittedCode] = useState('');
  const { data, isLoading, isError } = useVerifyCertificate(submittedCode);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedCode(inputCode.trim());
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-16 space-y-6">
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold text-slate-900">Verificación de Certificados</h1>
        <p className="text-sm text-slate-600">
          Ingresa el código o número de folio del certificado para validar su autenticidad.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          required
          placeholder="Ej. CERT-2026-00123"
          value={inputCode}
          onChange={(e) => setInputCode(e.target.value)}
          className="flex-1 border border-slate-300 rounded-lg px-4 py-2.5 text-sm"
        />
        <button
          type="submit"
          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg"
        >
          Verificar
        </button>
      </form>

      {isLoading && <p className="text-center text-sm text-slate-500">Consultando registro...</p>}

      {isError && submittedCode && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          No se encontró ningún certificado con el código <strong>{submittedCode}</strong>.
        </div>
      )}

      {data && (
        <div
          className={`p-6 rounded-xl border space-y-2 ${
            data.valid
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-amber-50 border-amber-200 text-amber-900'
          }`}
        >
          <p className="text-lg font-bold">
            {data.valid ? '✓ Certificado Válido y Vigente' : '⚠ Certificado Revocado / No Válido'}
          </p>
          <div className="text-sm space-y-1">
            <p>
              <strong>Código:</strong> {data.certificate.code}
            </p>
            <p>
              <strong>Estado:</strong> {data.certificate.status}
            </p>
            {data.certificate.issued_at && (
              <p>
                <strong>Fecha de emisión:</strong>{' '}
                {new Date(data.certificate.issued_at).toLocaleDateString()}
              </p>
            )}
            {data.certificate.revoked_reason && (
              <p className="text-red-700">
                <strong>Motivo de revocación:</strong> {data.certificate.revoked_reason}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}