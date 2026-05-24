'use client'

import { useState } from 'react'
import { FolderOpen, Search, Download, Clock, Paperclip, FileText } from 'lucide-react'
import { toast } from 'sonner'
import { CASES, fmtDate, fmtShortDate, fmtTime } from '@/lib/mock-data'

export default function ExpedientesPage() {
  const [query, setQuery] = useState('')

  const filtered = CASES.filter(c =>
    !query ||
    c.case_number.toLowerCase().includes(query.toLowerCase()) ||
    c.title.toLowerCase().includes(query.toLowerCase()) ||
    c.center_name.toLowerCase().includes(query.toLowerCase())
  )

  const handleExport = () => {
    toast.success(`CSV exportado — ${filtered.length} expediente${filtered.length !== 1 ? 's' : ''}`)
  }

  return (
    <div className="max-w-7xl w-full">
      <style>{`.exp-row:hover { background: color-mix(in srgb, var(--muted) 30%, transparent) !important; }`}</style>

      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
        <div>
          <h1 className="text-[28px] font-bold tracking-tight flex items-center gap-3 leading-none">
            Expedientes
            <span className="inline-flex items-center justify-center px-2 h-6 rounded-full text-xs font-semibold"
              style={{ background: 'var(--primary-tint)', color: 'var(--primary)' }}>
              {CASES.length}
            </span>
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--muted-foreground)' }}>Gestión completa de casos y documentación.</p>
        </div>
        <button
          onClick={() => toast.info('En producción: abre el formulario de nuevo expediente')}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '10px 16px', borderRadius: 12, background: 'var(--primary)', color: '#fff', fontSize: 13, fontWeight: 500, border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}
        >
          + Nuevo expediente
        </button>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3 flex-wrap mb-4">
        <div className="relative flex-1 max-w-[360px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none" style={{ color: 'var(--muted-foreground)' }} />
          <input
            type="text"
            placeholder="Buscar por número, objeto, centro..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-[9px] rounded-xl border text-sm outline-none"
            style={{ background: 'var(--background)', borderColor: 'var(--border)' }}
          />
        </div>
        <div className="flex-1" />
        <button
          onClick={handleExport}
          title="Exportar CSV"
          className="w-9 h-9 flex items-center justify-center rounded-xl border"
          style={{ background: 'var(--card)', color: 'var(--muted-foreground)', borderColor: 'var(--border-soft)' }}
        >
          <Download className="h-[15px] w-[15px]" />
        </button>
      </div>

      {/* Tabla */}
      <div className="rounded-2xl border overflow-hidden" style={{ background: 'var(--card)', boxShadow: 'var(--shadow-sm)' }}>
        <div className="overflow-x-auto">
          <table className="w-full text-[13px]">
            <thead>
              <tr>
                {['#', 'Número', 'Objeto', 'Centro', 'Audiencias', 'Próxima audiencia', 'Docs', 'Fecha alta'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-[11.5px] font-semibold uppercase tracking-[0.06em] border-b whitespace-nowrap"
                    style={{ color: 'var(--muted-foreground)', background: 'color-mix(in srgb, var(--muted) 40%, transparent)' }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-14 text-center">
                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ background: 'var(--muted)', color: 'var(--muted-foreground)' }}>
                      <FolderOpen className="h-7 w-7" />
                    </div>
                    <p className="text-[15px] font-semibold">Sin resultados para la búsqueda.</p>
                    <p className="text-[13px] mt-1" style={{ color: 'var(--muted-foreground)' }}>Probá con otros términos.</p>
                  </td>
                </tr>
              ) : (
                filtered.map((c, i) => (
                  <tr key={c.id} className="exp-row border-b last:border-0 transition-colors" style={{ borderColor: 'var(--border-soft)' }}>
                    <td className="px-4 py-[14px] tabular-nums" style={{ color: 'var(--muted-foreground)' }}>{i + 1}</td>
                    <td className="px-4 py-[14px]">
                      <span style={{ fontFamily: 'var(--font-mono), monospace', fontSize: 12, fontWeight: 500 }}>{c.case_number}</span>
                    </td>
                    <td className="px-4 py-[14px] max-w-[280px] truncate" style={{ color: 'var(--muted-foreground)' }}>{c.title}</td>
                    <td className="px-4 py-[14px] whitespace-nowrap" style={{ color: 'var(--muted-foreground)' }}>
                      <span style={{ fontSize: 12, padding: '2px 8px', borderRadius: 999, background: 'var(--primary-tint)', color: 'var(--primary)', fontWeight: 500 }}>
                        {c.center_name}
                      </span>
                    </td>
                    <td className="px-4 py-[14px]">
                      <span className="inline-flex items-center justify-center min-w-[24px] px-1.5 py-0.5 rounded-full text-[11px] font-semibold"
                        style={{ background: 'var(--muted)', color: 'var(--muted-foreground)', border: '1px solid var(--border-soft)' }}>
                        {c.hearings_count}
                      </span>
                    </td>
                    <td className="px-4 py-[14px]">
                      {c.next_hearing ? (
                        <span className="inline-flex items-center gap-2" style={{ color: 'var(--muted-foreground)' }}>
                          <Clock className="h-[13px] w-[13px] shrink-0" />
                          {fmtShortDate(c.next_hearing)} · {fmtTime(c.next_hearing)}
                        </span>
                      ) : (
                        <span style={{ color: 'color-mix(in srgb, var(--muted-foreground) 50%, transparent)', fontSize: 12.5 }}>Sin programar</span>
                      )}
                    </td>
                    <td className="px-4 py-[14px]">
                      {c.docs_count > 0 ? (
                        <button onClick={() => toast.info(`En producción: abre los ${c.docs_count} documento${c.docs_count !== 1 ? 's' : ''} adjuntos`)}
                          className="inline-flex items-center gap-1.5 text-[13px]" style={{ color: '#2563EB' }}>
                          <Paperclip className="h-[13px] w-[13px]" />{c.docs_count}
                        </button>
                      ) : (
                        <button onClick={() => toast.info('En producción: permite subir PDFs al Storage')}
                          className="p-1 rounded-lg transition-colors"
                          style={{ color: 'var(--muted-foreground)' }}>
                          <FileText className="h-[13px] w-[13px]" />
                        </button>
                      )}
                    </td>
                    <td className="px-4 py-[14px] text-[12.5px] tabular-nums" style={{ color: 'var(--muted-foreground)' }}>
                      {fmtDate(c.created_at)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {filtered.length > 0 && (
          <div className="flex items-center justify-between px-5 py-3.5 border-t text-[12.5px]" style={{ color: 'var(--muted-foreground)', borderColor: 'var(--border-soft)' }}>
            <div>Mostrando {filtered.length} de {CASES.length}</div>
            {query && (
              <button onClick={() => setQuery('')} className="text-[12px] font-medium" style={{ color: 'var(--primary)' }}>
                Limpiar filtro
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
