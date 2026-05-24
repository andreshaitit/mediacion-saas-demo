'use client'

import { CalendarOff, Plus } from 'lucide-react'
import { toast } from 'sonner'
import { HOLIDAYS } from '@/lib/mock-data'

function fmtFull(date: string) {
  return new Date(date + 'T12:00:00').toLocaleDateString('es-AR', { weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' })
}

export default function FeriadosPage() {
  const sorted = [...HOLIDAYS].sort((a, b) => a.date.localeCompare(b.date))
  const national = sorted.filter(h => h.type === 'national')
  const custom   = sorted.filter(h => h.type === 'custom')

  return (
    <div className="max-w-3xl w-full">
      {/* Header */}
      <div style={{ marginBottom: 28, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.025em', margin: 0 }}>Feriados</h1>
          <p style={{ color: 'var(--muted-foreground)', fontSize: 14, marginTop: 4 }}>Días no laborables que bloquean la creación de audiencias.</p>
        </div>
        <button
          onClick={() => toast.info('En producción: agrega un feriado personalizado al centro')}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '10px 16px', borderRadius: 12, background: 'var(--primary)', color: '#fff', fontSize: 13, fontWeight: 500, border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}
        >
          <Plus size={15} /> Agregar feriado
        </button>
      </div>

      {/* Feriados nacionales */}
      <Section title="Nacionales" subtitle={`${national.length} feriados nacionales en 2026`}>
        {national.map((h, i) => (
          <Row key={h.id} name={h.name} date={fmtFull(h.date)} type="national" last={i === national.length - 1} />
        ))}
      </Section>

      <div style={{ marginTop: 20 }} />

      {/* Feriados personalizados */}
      <Section title="Del centro" subtitle={`${custom.length} feriados específicos de cada centro`}>
        {custom.map((h, i) => (
          <Row key={h.id} name={h.name} date={fmtFull(h.date)} type="custom" centerName={h.center_id === 'c1' ? 'General Güemes' : h.center_id === 'c3' ? 'Tartagal' : 'Orán'} last={i === custom.length - 1} />
        ))}
      </Section>
    </div>
  )
}

function Section({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div style={{ background: 'var(--card)', borderRadius: 16, border: '1px solid var(--border-soft)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
      <div style={{ padding: '18px 20px', borderBottom: '1px solid var(--border-soft)' }}>
        <div style={{ fontSize: 15, fontWeight: 600 }}>{title}</div>
        <div style={{ fontSize: 12, color: 'var(--muted-foreground)', marginTop: 2 }}>{subtitle}</div>
      </div>
      {children}
    </div>
  )
}

function Row({ name, date, type, centerName, last }: { name: string; date: string; type: string; centerName?: string; last: boolean }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 20px', borderBottom: last ? 'none' : '1px solid var(--border-soft)' }}>
      <div style={{ width: 36, height: 36, borderRadius: 10, flexShrink: 0, display: 'grid', placeItems: 'center', background: type === 'national' ? 'rgba(37,99,235,0.10)' : 'rgba(255,149,0,0.12)', color: type === 'national' ? '#2563EB' : '#B86A00' }}>
        <CalendarOff size={16} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 500 }}>{name}</div>
        <div style={{ fontSize: 12, color: 'var(--muted-foreground)', marginTop: 2, textTransform: 'capitalize' }}>
          {date}
          {centerName && <span style={{ marginLeft: 6, padding: '1px 7px', borderRadius: 999, fontSize: 11, background: 'var(--primary-tint)', color: 'var(--primary)', fontWeight: 500 }}>{centerName}</span>}
        </div>
      </div>
      <span style={{ fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', padding: '3px 9px', borderRadius: 999, background: type === 'national' ? 'rgba(37,99,235,0.08)' : 'rgba(255,149,0,0.10)', color: type === 'national' ? '#2563EB' : '#B86A00', flexShrink: 0 }}>
        {type === 'national' ? 'Nacional' : 'Centro'}
      </span>
    </div>
  )
}
