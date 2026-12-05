'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useCourses, useSchools } from '@/hooks/useCatalog';

/* ------------------------------------------------------------------ */
/*  Configuración                                                      */
/* ------------------------------------------------------------------ */

const PAGE_SIZE = 6;

/** Marcos normativos que aparecen bajo el buscador (clic = buscar). */
const NORMATIVE_CHIPS = [
  'D.S. 003-2017-MINAM (Aire)',
  'D.S. 004-2017-MINAM (Agua)',
  'D.L. 1278 (Residuos)',
  'R.C.D. 00021-2023-OEFA',
];

type ModalityKey = 'live' | 'async' | 'hybrid';
type LevelKey = 'intermediate' | 'advanced' | 'auditor';
type HoursKey = '20-40' | '40-60' | '60+';
type SortKey = 'recent' | 'price-asc' | 'price-desc' | 'hours-desc';

const MODALITIES: { key: ModalityKey; label: string }[] = [
  { key: 'live', label: 'Online en Vivo (Zoom)' },
  { key: 'async', label: 'Asincrónico Aula Virtual' },
  { key: 'hybrid', label: 'Híbrido Presencial / Virtual' },
];

const LEVELS: { key: LevelKey; label: string }[] = [
  { key: 'intermediate', label: 'Intermedio' },
  { key: 'advanced', label: 'Avanzado & Especialista' },
  { key: 'auditor', label: 'Auditor Líder Sectorial' },
];

const HOURS: { key: HoursKey; label: string; min: number; max: number }[] = [
  { key: '20-40', label: '20 - 40 hrs', min: 0, max: 40 },
  { key: '40-60', label: '40 - 60 hrs', min: 40, max: 60 },
  { key: '60+', label: '60+ hrs', min: 60, max: Infinity },
];

const SORTS: { key: SortKey; label: string }[] = [
  { key: 'recent', label: 'Más recientes' },
  { key: 'price-asc', label: 'Precio: menor a mayor' },
  { key: 'price-desc', label: 'Precio: mayor a menor' },
  { key: 'hours-desc', label: 'Mayor carga horaria' },
];

/* ------------------------------------------------------------------ */
/*  Helpers (los campos opcionales se leen de forma segura)            */
/* ------------------------------------------------------------------ */

type AnyRecord = Record<string, unknown>;

const field = (c: unknown, ...keys: string[]): unknown => {
  const rec = c as AnyRecord;
  for (const k of keys) {
    const v = rec?.[k];
    if (v !== undefined && v !== null && v !== '') return v;
  }
  return undefined;
};

const str = (v: unknown) => (v === undefined || v === null ? '' : String(v));

const toList = (v: unknown): string[] => {
  if (Array.isArray(v)) return v.map((x) => (typeof x === 'object' ? str((x as AnyRecord).name) : str(x))).filter(Boolean);
  if (typeof v === 'string') return v.split(/[,;|]/).map((s) => s.trim()).filter(Boolean);
  return [];
};

const normalize = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

function modalityOf(raw: unknown): ModalityKey {
  const m = normalize(str(raw));
  if (/hibri|hybrid|presencial|blended|campo/.test(m)) return 'hybrid';
  if (/vivo|live|sincron|zoom|online_live/.test(m) && !/asincron/.test(m)) return 'live';
  return 'async';
}

function levelOf(raw: unknown): LevelKey | null {
  const l = normalize(str(raw));
  if (!l) return null;
  if (/auditor|lider|lead|expert/.test(l)) return 'auditor';
  if (/avanz|advanced|especial|specialist/.test(l)) return 'advanced';
  if (/intermed/.test(l)) return 'intermediate';
  return null;
}

function currencySymbol(code: string) {
  switch (code.toUpperCase()) {
    case 'PEN':
      return 'S/ ';
    case 'EUR':
      return '€';
    default:
      return '$';
  }
}

const fmt = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2));

/* ------------------------------------------------------------------ */
/*  Iconos inline (sin dependencias)                                   */
/* ------------------------------------------------------------------ */

type IconProps = { className?: string };
const base = 'shrink-0';
const svg = (path: React.ReactNode) =>
  function Icon({ className = 'w-4 h-4' }: IconProps) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`${base} ${className}`}
        aria-hidden
      >
        {path}
      </svg>
    );
  };

const IconSearch = svg(<><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>);
const IconArrowRight = svg(<><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>);
const IconArrowLeft = svg(<><path d="M19 12H5" /><path d="m11 6-6 6 6 6" /></>);
const IconChevronRight = svg(<path d="m9 6 6 6-6 6" />);
const IconChevronDown = svg(<path d="m6 9 6 6 6-6" />);
const IconCheckCircle = svg(<><circle cx="12" cy="12" r="9" /><path d="m8.5 12 2.5 2.5 5-5" /></>);
const IconSliders = svg(
  <><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0" /><circle cx="16" cy="6" r="2" /><circle cx="10" cy="12" r="2" /><circle cx="18" cy="18" r="2" /></>
);
const IconBuilding = svg(
  <><rect x="4" y="3" width="16" height="18" rx="1" /><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3" /></>
);
const IconMonitor = svg(<><rect x="3" y="4" width="18" height="12" rx="1.5" /><path d="M8 20h8M12 16v4" /></>);
const IconUsers = svg(
  <><circle cx="9" cy="8" r="3" /><path d="M3 20c0-3.3 2.7-5 6-5s6 1.7 6 5" /><circle cx="17" cy="9" r="2.5" /><path d="M16 15c3 0 5 1.5 5 4" /></>
);
const IconTag = svg(<><path d="M3 12V4h8l10 10-8 8L3 12Z" /><circle cx="7.5" cy="8" r="1.2" /></>);
const IconTool = svg(<><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="m7 10 3 2-3 2M12 14h4" /></>);

/* ------------------------------------------------------------------ */
/*  Página                                                             */
/* ------------------------------------------------------------------ */

export default function PublicCatalogPage() {
  const { data: courses = [], isLoading } = useCourses();
  const { data: schools = [] } = useSchools();

  const [query, setQuery] = useState('');
  const [selectedSchool, setSelectedSchool] = useState<string>('all');
  const [modalities, setModalities] = useState<ModalityKey[]>([]);
  const [levels, setLevels] = useState<LevelKey[]>([]);
  const [hours, setHours] = useState<HoursKey[]>([]);
  const [sort, setSort] = useState<SortKey>('recent');
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const searchRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  // Atajo ⌘K / Ctrl+K para enfocar el buscador
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Volver a la página 1 al cambiar cualquier filtro
  useEffect(() => setPage(1), [query, selectedSchool, modalities, levels, hours, sort]);

  const schoolName = useMemo(() => {
    const map = new Map<string, string>();
    schools.forEach((s) => {
      if (s.id !== undefined) map.set(String(s.id), s.name);
      if (s.slug) map.set(String(s.slug), s.name);
    });
    return map;
  }, [schools]);

  const activeCourses = useMemo(() => courses.filter((c) => c.is_active !== false), [courses]);

  const schoolCounts = useMemo(() => {
    const counts = new Map<string, number>();
    activeCourses.forEach((c) => {
      const k = String(c.school);
      counts.set(k, (counts.get(k) || 0) + 1);
    });
    return counts;
  }, [activeCourses]);

  const filtered = useMemo(() => {
    const q = normalize(query.trim());

    const list = activeCourses.filter((c) => {
      if (selectedSchool !== 'all' && String(c.school) !== selectedSchool) return false;

      if (modalities.length && !modalities.includes(modalityOf(c.modality))) return false;

      if (levels.length) {
        const lv = levelOf(field(c, 'level'));
        if (!lv || !levels.includes(lv)) return false;
      }

      if (hours.length) {
        const h = Number(c.duration_hours || 0);
        const ok = HOURS.filter((r) => hours.includes(r.key)).some((r) => h >= r.min && h <= r.max);
        if (!ok) return false;
      }

      if (q) {
        const haystack = normalize(
          [
            c.title,
            field(c, 'short_description'),
            field(c, 'description'),
            ...toList(field(c, 'tags')),
            ...toList(field(c, 'tools', 'software')),
            schoolName.get(String(c.school)),
          ]
            .map(str)
            .join(' ')
        );
        if (!q.split(/\s+/).every((word) => haystack.includes(word))) return false;
      }
      return true;
    });

    const created = (c: unknown) => {
      const d = field(c, 'created_at', 'start_date', 'updated_at');
      const t = d ? Date.parse(str(d)) : NaN;
      return Number.isNaN(t) ? Number(field(c, 'id')) || 0 : t;
    };

    return [...list].sort((a, b) => {
      switch (sort) {
        case 'price-asc':
          return Number(a.price || 0) - Number(b.price || 0);
        case 'price-desc':
          return Number(b.price || 0) - Number(a.price || 0);
        case 'hours-desc':
          return Number(b.duration_hours || 0) - Number(a.duration_hours || 0);
        default:
          return created(b) - created(a);
      }
    });
  }, [activeCourses, selectedSchool, modalities, levels, hours, query, sort, schoolName]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const goTo = (p: number) => {
    setPage(p);
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const clearFilters = () => {
    setQuery('');
    setSelectedSchool('all');
    setModalities([]);
    setLevels([]);
    setHours([]);
  };

  const toggle = <T,>(list: T[], value: T, setter: (v: T[]) => void) =>
    setter(list.includes(value) ? list.filter((x) => x !== value) : [...list, value]);

  return (
    <div className="min-h-screen">
      {/* ============================ HERO ============================ */}
      <section className="border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-12">
          

          <h1 className="mt-3 text-3xl sm:text-4xl md:text-[44px] font-extrabold tracking-tight text-white leading-tight">
            Catálogo de Especializaciones Profesionales
          </h1>
          <p className="mt-3 max-w-3xl text-base md:text-lg text-white leading-relaxed">
            Programas técnicos y cursos prácticos con acreditación profesional, validez en licitaciones
            internacionales y rigurosidad normativa según estándares ISO, OEFA y MINAM.
          </p>

          {/* Buscador */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="mt-7 flex items-center gap-3 rounded-xl  p-2 pl-4 shadow-sm ring-1 ring-slate-200 focus-within:ring-2 focus-within:ring-sky-400"
          >
            <IconSearch className="w-5 h-5 text-sky-600" />
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por tecnología, normativa (ECA, LMP), contaminante o software (AERMOD, QGIS)..."
              className="flex-1 min-w-0 bg-transparent py-2 text-sm md:text-base text-slate-800 placeholder:text-slate-400 outline-none"
            />
            <kbd className="hidden md:inline-flex items-center rounded-md bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-500">
              ⌘K
            </kbd>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 hover:bg-sky-600 px-4 md:px-6 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              Explorar <IconArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Marcos técnicos */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mr-1">
              Marcos técnicos directos:
            </span>
            {NORMATIVE_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => setQuery(chip.split(' (')[0])}
                className="rounded-md  px-2.5 py-1 text-[11px] font-semibold text-slate-700 ring-1 ring-slate-200 hover:ring-sky-400 hover:text-sky-700 transition"
              >
                {chip}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ========================= CONTENIDO ========================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-12 bg-black">
        <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
          {/* ------------------------- SIDEBAR ------------------------- */}
          <aside className="flex flex-col gap-6">
            <button
              type="button"
              onClick={() => setShowFilters((v) => !v)}
              className="lg:hidden w-full flex items-center justify-between rounded-xl  px-4 py-3 text-sm font-semibold text-slate-800 shadow-sm ring-1 ring-slate-200"
            >
              <span className="inline-flex items-center gap-2">
                <IconSliders className="w-4 h-4 text-[#0F5A7A]" /> Filtros técnicos
              </span>
              <IconChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>

            <div className={`${showFilters ? 'block' : 'hidden'} lg:block rounded-2xl  p-6 shadow-sm ring-1 ring-slate-200/70`}>
              <div className="flex items-center justify-between">
                <h2 className="inline-flex items-center gap-2 text-base font-bold text-white">
                  <IconSliders className="w-5 h-5 text-[#0F5A7A]" />
                  Filtros Técnicos
                </h2>
                <button type="button" onClick={clearFilters} className="text-xs font-semibold text-[#0F5A7A] hover:underline">
                  Limpiar
                </button>
              </div>

              {/* Área temática */}
              <FilterGroup title="Área temática" className="text-white">
                <RadioRow
                  label="Todos"
                  count={activeCourses.length}
                  checked={selectedSchool === 'all'}
                  onChange={() => setSelectedSchool('all')}
                />
                {schools.map((s) => {
                  const key = String(s.id ?? s.slug);
                  return (
                    <RadioRow
                      key={key}
                      label={s.name}
                      count={schoolCounts.get(key) || 0}
                      checked={selectedSchool === key}
                      onChange={() => setSelectedSchool(key)}
                    />
                  );
                })}
              </FilterGroup>

              {/* Modalidad */}
              <FilterGroup title="Modalidad de estudio" className="text-white">
                <CheckRow label="Todas las modalidades" checked={modalities.length === 0} onChange={() => setModalities([])} />
                {MODALITIES.map((m) => (
                  <CheckRow
                    key={m.key}
                    label={m.label}
                    checked={modalities.includes(m.key)}
                    onChange={() => toggle(modalities, m.key, setModalities)}
                  />
                ))}
              </FilterGroup>

              {/* Nivel */}
              <FilterGroup title="Nivel profesional" className="text-white">
                {LEVELS.map((l) => (
                  <CheckRow
                    key={l.key}
                    label={l.label}
                    checked={levels.includes(l.key)}
                    onChange={() => toggle(levels, l.key, setLevels)}
                  />
                ))}
              </FilterGroup>

              {/* Carga horaria */}
              <FilterGroup title="Carga horaria lectiva" last className="text-white">
                <div className="flex flex-wrap gap-2">
                  {HOURS.map((h) => {
                    const active = hours.includes(h.key);
                    return (
                      <button
                        key={h.key}
                        type="button"
                        onClick={() => toggle(hours, h.key, setHours)}
                        className={`rounded-lg px-3 py-2 text-xs font-bold transition ${
                          active ? 'bg-[#0F5A7A] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {h.label}
                      </button>
                    );
                  })}
                </div>
              </FilterGroup>
            </div>

            {/* Card B2B */}
            <div className="relative overflow-hidden rounded-2xl p-6">
              <div className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-lime-200/70" />
              <p className="relative inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                <IconBuilding className="w-4 h-4" /> Planes B2B
              </p>
              <h3 className="relative mt-2 text-lg font-bold leading-snug text-white">¿Capacitación corporativa in-house?</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-white">
                Entrene a sus equipos de ingeniería ambiental con programas adaptados a sus compromisos IGA y ECA.
              </p>
              <Link
                href="/contacto"
                className="relative mt-4 inline-flex items-center gap-1 text-sm font-semibold text-white hover:underline"
              >
                Contactar consultor técnico <IconArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </aside>

          {/* ------------------------ RESULTADOS ----------------------- */}
          <div ref={resultsRef} className="space-y-6 scroll-mt-24">
            {/* Barra superior */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl  px-5 py-3.5 shadow-sm ring-1 ring-slate-200/70">
              <p className="text-sm text-white">
                Mostrando <strong className="text-white">{pageItems.length}</strong> de{' '}
                <strong className="text-white">{filtered.length}</strong> especializaciones homologadas
              </p>
              <label className="flex items-center gap-3 text-xs font-semibold text-white">
                Ordenar por:
                <span className="relative">
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value as SortKey)}
                    className="appearance-none rounded-lg bg-slate-100 py-2 pl-4 pr-9 text-sm font-semibold text-slate-800 outline-none focus:ring-2 focus:ring-sky-400"
                  >
                    {SORTS.map((s) => (
                      <option key={s.key} value={s.key}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                  <IconChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                </span>
              </label>
            </div>

            {/* Grid */}
            {isLoading ? (
              <div className="grid gap-6 md:grid-cols-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="h-[440px] animate-pulse rounded-2xl  ring-1 ring-slate-200/70" />
                ))}
              </div>
            ) : pageItems.length === 0 ? (
              <div className="rounded-2xl  p-12 text-center shadow-sm ring-1 ring-slate-200/70">
                <p className="text-lg font-semibold text-slate-800">No encontramos especializaciones con esos filtros.</p>
                <button type="button" onClick={clearFilters} className="mt-3 text-sm font-semibold text-sky-600 hover:underline">
                  Limpiar filtros
                </button>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2">
                {pageItems.map((course) => (
                  <CourseCard key={course.id} course={course} schoolName={schoolName.get(String(course.school))} />
                ))}
              </div>
            )}

            {/* Paginación */}
            {!isLoading && filtered.length > PAGE_SIZE && (
              <Pagination current={currentPage} total={totalPages} onChange={goTo} />
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Card de curso                                                      */
/* ------------------------------------------------------------------ */

type CourseLike = {
  id: string | number;
  title: string;
  modality?: unknown;
  duration_hours?: unknown;
  price?: unknown;
  currency?: unknown;
  thumbnail_url?: unknown;
};

function CourseCard({ course, schoolName }: { course: CourseLike; schoolName?: string }) {
  const modality = modalityOf(course.modality);
  const schedule = str(field(course, 'schedule', 'schedule_label', 'live_days'));
  const customBadge = str(field(course, 'badge', 'badge_label'));
  const isPresale = Boolean(field(course, 'is_presale', 'presale'));

  const badge = customBadge
    ? { text: customBadge, tone: 'promo' as const }
    : isPresale
    ? { text: `Preventa Exclusiva ${new Date().getFullYear()}`, tone: 'promo' as const }
    : modality === 'live'
    ? { text: schedule ? `En Vivo: ${schedule}` : 'En Vivo', tone: 'live' as const }
    : modality === 'hybrid'
    ? { text: 'Híbrido (Campo / Aula)', tone: 'hybrid' as const }
    : { text: 'Asincrónico Aula Virtual', tone: 'async' as const };

  const tags = toList(field(course, 'tags')).slice(0, 2);
  if (tags.length === 0) {
    if (schoolName) tags.push(schoolName);
    const lv = str(field(course, 'level'));
    if (lv) tags.push(lv);
  }

  const tools = toList(field(course, 'tools', 'software'));
  const toolsLabel = str(field(course, 'tools_label')) || 'Software';

  const price = Number(course.price || 0);
  const currency = str(course.currency) || 'USD';
  const symbol = currencySymbol(currency);
  const regular = Number(field(course, 'original_price', 'regular_price', 'compare_at_price') || 0);
  const installments = Number(field(course, 'installments', 'installment_count') || 0);
  const installmentPrice = Number(field(course, 'installment_price', 'installment_amount') || 0);

  let priceNote: { text: string; green: boolean } = { text: 'Acceso inmediato', green: false };
  if (price === 0) priceNote = { text: 'Acceso libre', green: true };
  else if (regular > price) priceNote = { text: `Precio regular: ${symbol}${fmt(regular)} ${currency}`, green: true };
  else if (installments > 1)
    priceNote = {
      text: `o ${installments} cuotas de ${symbol}${fmt(installmentPrice || Math.ceil(price / installments))}`,
      green: true,
    };

  const description = str(field(course, 'short_description', 'description'));
  const thumb = str(course.thumbnail_url);
  const hours = Number(course.duration_hours || 0);

  return (
    <article className="group flex flex-col rounded-2xl  p-5 shadow-sm ring-1 ring-slate-200/70 transition hover:shadow-md hover:-translate-y-0.5">
      {/* Imagen */}
      <Link href={`/cursos/${course.id}`} className="relative block overflow-hidden rounded-xl aspect-[16/7.5] bg-gradient-to-br from-sky-100 via-slate-100 to-lime-100">
        {thumb && (
          <img
            src={thumb}
            alt={course.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        <span
          className={`absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[11px] font-bold shadow-sm ${
            badge.tone === 'promo' ? 'bg-green-700 text-white' : ' text-slate-800'
          }`}
        >
          {badge.tone === 'live' && <span className="h-2 w-2 rounded-full bg-green-500" />}
          {badge.tone === 'hybrid' && <IconUsers className="w-3.5 h-3.5 text-[#0F5A7A]" />}
          {badge.tone === 'async' && <IconMonitor className="w-3.5 h-3.5 text-[#0F5A7A]" />}
          {badge.tone === 'promo' && <IconTag className="w-3.5 h-3.5" />}
          {badge.text}
        </span>
        {hours > 0 && (
          <span className="absolute right-2.5 top-2.5 rounded-md bg-slate-900/80 px-2 py-1 text-[11px] font-bold text-white backdrop-blur-sm">
            {hours} hrs
          </span>
        )}
      </Link>

      {/* Tags */}
      {tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <span key={t} className="rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-semibold text-white">
              {t}
            </span>
          ))}
        </div>
      )}

      {/* Título + descripción */}
      <h3 className="mt-2 text-xl font-bold leading-snug text-white">
        <Link href={`/cursos/${course.id}`} className="hover:text-[#0F5A7A]">
          {course.title}
        </Link>
      </h3>
      {description && <p className="mt-2 text-sm leading-relaxed text-white line-clamp-2">{description}</p>}

      {/* Herramientas */}
      {tools.length > 0 && (
        <div className="mt-3 flex items-center gap-1.5 rounded-md bg-slate-50 px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 ring-1 ring-slate-100">
          <IconTool className="w-3.5 h-3.5 text-[#0F5A7A]" />
          <span className="truncate">
            {toolsLabel}: {tools.join(' + ')}
          </span>
        </div>
      )}

      {/* Precio + CTA */}
      <div className="mt-auto flex items-end justify-between gap-3 pt-6">
        <div>
          <p className="text-2xl font-extrabold text-white">
            {price === 0 ? (
              'Gratis'
            ) : (
              <>
                {symbol}
                {fmt(price)} <span className="text-xs font-semibold text-white">{currency}</span>
              </>
            )}
          </p>
          <p className={`mt-0.5 text-xs font-medium ${priceNote.green ? 'text-green-700' : 'text-slate-700'}`}>{priceNote.text}</p>
        </div>
        <Link
          href={`/cursos/${course.id}`}
          className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-sky-500 hover:text-white"
        >
          Ver curso <IconChevronRight className="w-4 h-4" />
        </Link>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/*  Sub-componentes de filtros y paginación                            */
/* ------------------------------------------------------------------ */

function FilterGroup({ title, children, last,className = '' }: { title: string; children: React.ReactNode; last?: boolean ,className?: string;}) {
  return (
    <div className={`pt-6 ${last ? '' : 'pb-6 border-b border-slate-200'} ${className}`}>
      <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-800">{title}</h3>
      <div className="space-y-2.5">{children}</div>
    </div>
  );
}

function RadioRow({ label, count, checked, onChange }: { label: string; count: number; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700">
      <input type="radio" checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        className={`grid h-4 w-4 place-items-center rounded-full border transition ${
          checked ? 'border-[#0F5A7A]' : 'border-slate-400'
        } peer-focus-visible:ring-2 peer-focus-visible:ring-sky-400`}
      >
        {checked && <span className="h-2 w-2 rounded-full bg-[#0F5A7A]" />}
      </span>
      <span className={`flex-1 ${checked ? 'font-medium text-white' : ''}`}>{label}</span>
      <span className="rounded bg-slate-100 px-1.5 text-[11px] font-semibold text-slate-500">{count}</span>
    </label>
  );
}

function CheckRow({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700">
      <input type="checkbox" checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        className={`grid h-4 w-4 place-items-center rounded-[3px] border transition ${
          checked ? 'border-[#0F5A7A] bg-[#0F5A7A]' : 'border-slate-400 '
        } peer-focus-visible:ring-2 peer-focus-visible:ring-sky-400`}
      >
        {checked && (
          <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 text-white" fill="none" stroke="currentColor" strokeWidth={2.5}>
            <path d="m2.5 6 2.5 2.5 4.5-5" />
          </svg>
        )}
      </span>
      <span className={checked ? 'font-medium text-white' : ''}>{label}</span>
    </label>
  );
}

function Pagination({ current, total, onChange }: { current: number; total: number; onChange: (p: number) => void }) {
  // 1 … (actual-1, actual, actual+1) … última
  const pages: (number | '…')[] = [];
  for (let p = 1; p <= total; p++) {
    if (p === 1 || p === total || Math.abs(p - current) <= 1) pages.push(p);
    else if (pages[pages.length - 1] !== '…') pages.push('…');
  }

  return (
    <nav
      aria-label="Paginación"
      className="flex items-center justify-between gap-3 rounded-2xl  px-4 py-3 shadow-sm ring-1 ring-slate-200/70"
    >
      <button
        type="button"
        disabled={current === 1}
        onClick={() => onChange(current - 1)}
        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 disabled:text-slate-400 disabled:bg-slate-50 hover:bg-slate-50"
      >
        <IconArrowLeft className="w-4 h-4" /> <span className="hidden sm:inline">Anterior</span>
      </button>

      <div className="flex items-center gap-1.5">
        {pages.map((p, i) =>
          p === '…' ? (
            <span key={`e${i}`} className="px-1 text-slate-500">
              …
            </span>
          ) : (
            <button
              key={p}
              type="button"
              onClick={() => onChange(p)}
              aria-current={p === current ? 'page' : undefined}
              className={`h-9 min-w-[2.25rem] rounded-lg px-3 text-sm font-semibold transition ${
                p === current ? 'bg-sky-500 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {p}
            </button>
          )
        )}
      </div>

      <button
        type="button"
        disabled={current === total}
        onClick={() => onChange(current + 1)}
        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-slate-800 ring-1 ring-slate-200 disabled:text-slate-400 disabled:bg-slate-50 hover:bg-slate-50"
      >
        <span className="hidden sm:inline">Siguiente</span> <IconArrowRight className="w-4 h-4" />
      </button>
    </nav>
  );
}
