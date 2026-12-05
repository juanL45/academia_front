'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useCourses } from '@/hooks/useCatalog';
import { useTestimonials, useCreateContactLead } from '@/hooks/useCommunityReports';
import Image from 'next/image';
export default function HomePage() {
  const { data: courses = [] } = useCourses();
  const { data: testimonials = [] } = useTestimonials();
  const createLead = useCreateContactLead();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const featuredCourses = courses.filter((c) => c.is_active !== false).slice(0, 3);
  const publishedTestimonials = testimonials.filter((t) => t.is_published !== false);

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createLead.mutateAsync({
      full_name: fullName,
      email,
      phone,
      company,
      message,
      kind: 'web_home',
    });
    setSent(true);
    setFullName('');
    setEmail('');
    setPhone('');
    setCompany('');
    setMessage('');
  };

  return (
    <div className="space-y-20 pb-20">
      {/* Hero */}
      <section className="text-white py-20 px-4">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <Image  className='mx-auto rounded-full object-cover border-2 border-white' src="/logo.png" width={300} alt="Logo" height={300}/>

          
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Impulsa tu carrera y tu equipo con formación especializada
          </h1>
          <p className="text-lg  max-w-2xl mx-auto">
            Cursos prácticos, clases en vivo, evaluaciones certificadas y programas corporativos a medida.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              href="/cursos"
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 font-semibold rounded-xl text-white"
            >
              Explorar Cursos
            </Link>
            <Link
              href="/certificados/verificar"
              className="px-6 py-3 bg-slate-800 hover:bg-slate-700 font-semibold rounded-xl text-white"
            >
              Validar Certificado
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="max-w-7xl mx-auto px-4 space-y-6 ">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">Cursos Destacados</h2>
          <Link href="/cursos" className="text-sm text-indigo-600 hover:underline font-medium">
            Ver todos →
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {featuredCourses.map((c) => (
            <div key={c.id} className=" border rounded-2xl p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <span className="text-xs font-semibold text-indigo-600 uppercase">
                  {c.modality} • {c.duration_hours}h
                </span>
                <h3 className="text-lg font-bold text-slate-900">{c.title}</h3>
                <p className="text-sm text-slate-600 line-clamp-2">{c.short_description}</p>
              </div>
              <Link
                href={`/cursos/${c.id}`}
                className="block text-center py-2 bg-slate-900 text-white text-sm font-medium rounded-lg"
              >
                Ver Detalles
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      {publishedTestimonials.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 space-y-6">
          <h2 className="text-2xl font-bold text-slate-900">Testimonios</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {publishedTestimonials.map((t) => (
              <div key={t.id} className="bg-white border rounded-2xl p-6 space-y-3">
                <p className="text-sm text-slate-700 italic">&ldquo;{t.content}&rdquo;</p>
                <div>
                  <p className="font-bold text-sm text-slate-900">{t.author_name}</p>
                  <p className="text-xs text-slate-500">
                    {[t.author_role, t.company].filter(Boolean).join(' • ')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Contact Lead Form */}
      <section className="max-w-2xl mx-auto px-4">
        <form
          onSubmit={handleLeadSubmit}
          className=" border border-slate-200 rounded-2xl p-8 space-y-4 shadow-sm"
        >
          <h2 className="text-2xl font-bold text-white">Contáctanos</h2>
          <p className="text-sm text-white">
            Solicita información sobre cursos o planes corporativos para tu empresa.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            <input
              required
              placeholder="Nombre completo *"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="border  rounded-lg px-3.5 py-2 text-sm text-white"
            />
            <input
              type="email"
              placeholder="Correo electrónico"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border border-white rounded-lg px-3.5 py-2 text-sm text-white"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <input
              placeholder="Teléfono"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="border border-white rounded-lg px-3.5 py-2 text-sm text-white"
            />
            <input
              placeholder="Empresa (opcional)"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="border border-white rounded-lg px-3.5 py-2 text-sm text-white"
            />
          </div>

          <textarea
            rows={3}
            placeholder="¿En qué podemos ayudarte?"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="border  rounded-lg px-3.5 py-2 text-sm text-white w-full"
          />

          {sent && (
            <p className="text-sm text-emerald-700 bg-emerald-50 p-3 rounded-lg">
              Mensaje enviado correctamente. Nos pondremos en contacto pronto.
            </p>
          )}

          <button
            type="submit"
            disabled={createLead.isPending}
            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-sm"
          >
            Enviar Consulta
          </button>
        </form>
      </section>
    </div>
  );
}