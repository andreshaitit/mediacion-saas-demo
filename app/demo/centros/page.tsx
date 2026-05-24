'use client'

import { useState } from 'react'
import { Building2, Plus, UserPlus, Search, ArrowRight, ToggleRight, ToggleLeft } from 'lucide-react'
import { toast } from 'sonner'
import { CENTERS } from '@/lib/mock-data'

export default function CentrosPage() {
  const [search, setSearch] = useState('')

  const filtered = CENTERS.filter(c =>
    !search.trim() ||
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.slug.includes(search.toLowerCase()) ||
    c.city.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      <style>{`
        .centro-card { transition: box-shadow 150ms ease, transform 150ms ease; }
        .centro-card:hover { box-shadow: 0 4px 14px rgba(15,15,16,0.08), 0 1px 2px rgba(15,15,16,0.04) !important; transform: translateY(-1px); }
        .centro-ver-btn:hover { background: var(--primary-tint) !important; color: var(--primary) !important; }
        .centro-action-btn:hover { background: var(--surface-2) !important; color: var(--foreground) !important; }
      `}</style>

      {/* Header */}
      <div style={{ marginBottom: 28, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.025em', margin: 0, display: 'flex', alignItems: 'center', gap: 12 }}>
            Centros
            <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: 26, height: 24, padding: '0 8px', borderRadius: 999, background: 'var(--primary-tint)', color: 'var(--primary)', fontSize: 12, fontWeight: 600 }}>
              {CENTERS.length}
            </span>
          </h1>
          <p style={{ color: 'var(--muted-foreground)', fontSize: 14, marginTop: 4 }}>Municipios suscriptos a la plataforma.</p>
        </div>
        <button
          onClick={() => toast.info('En producción: abre el formulario para crear un nuevo centro')}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '10px 16px', borderRadius: 12, background: 'var(--primary)', color: '#fff', fontSize: 13, fontWeight: 500, border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}
        >
          <Plus size={15} /> Nuevo centro
        </button>
      </div>

      {/* Search */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
        <div style={{ position: 'relative', flex: 1, maxWidth: 360 }}>
          <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted-foreground)', pointerEvents: 'none' }} />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Buscar centro..."
            style={{ width: '100%', padding: '10px 14px 10px 36px', borderRadius: 12, border: '1px solid var(--border)', background: 'var(--card)', color: 'var(--foreground)', fontSize: 13, outline: 'none', fontFamily: 'inherit' }}
          />
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '56px 24px', background: 'var(--card)', borderRadius: 16, border: '1px solid var(--border-soft)' }}>
          <div style={{ width: 64, height: 64, borderRadius: 16, background: 'var(--surface-2)', display: 'grid', placeItems: 'center', color: 'var(--muted-foreground)', margin: '0 auto 16px' }}>
            <Building2 size={28} />
          </div>
          <div style={{ fontSize: 15, fontWeight: 600 }}>Sin resultados para &ldquo;{search}&rdquo;</div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map(c => (
            <div key={c.id} className="centro-card"
              style={{ background: 'var(--card)', borderRadius: 16, border: '1px solid var(--border-soft)', padding: 20, boxShadow: 'var(--shadow-sm)' }}>

              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 16 }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center', minWidth: 0 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 11, background: 'var(--primary-tint)', color: 'var(--primary)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                    <Building2 size={20} />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 15, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--muted-foreground)', fontFamily: 'var(--font-mono), monospace', marginTop: 2 }}>/{c.slug}</div>
                    <div style={{ fontSize: 12, color: 'var(--muted-foreground)', marginTop: 1 }}>{c.city}, {c.province}</div>
                  </div>
                </div>
                <span style={{
                  flexShrink: 0, fontSize: 11, fontWeight: 500, padding: '3px 9px', borderRadius: 999,
                  background: c.is_active ? 'rgba(16,185,129,0.12)' : 'var(--surface-2)',
                  color:      c.is_active ? '#058A2A' : 'var(--muted-foreground)',
                  border: c.is_active ? 'none' : '1px solid var(--border-soft)',
                  display: 'flex', alignItems: 'center', gap: 5,
                }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: c.is_active ? '#34C759' : 'var(--muted-foreground)', display: 'inline-block' }} />
                  {c.is_active ? 'Activo' : 'Inactivo'}
                </span>
              </div>

              {/* Stats */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 16 }}>
                {[
                  { value: c.cases_count,    label: 'Expedientes' },
                  { value: c.hearings_count, label: 'Audiencias' },
                  { value: c.users_count,    label: 'Usuarios' },
                ].map(({ value, label }) => (
                  <div key={label} style={{ padding: 10, background: 'var(--surface-2)', borderRadius: 10 }}>
                    <div style={{ fontSize: 18, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{value.toLocaleString('es-AR')}</div>
                    <div style={{ fontSize: 11, color: 'var(--muted-foreground)', marginTop: 2 }}>{label}</div>
                  </div>
                ))}
              </div>

              {/* Ver centro button */}
              <button
                onClick={() => toast.info(`En producción: accede al panel del centro "${c.city}"`)}
                className="centro-ver-btn"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, width: '100%', padding: '10px 16px', borderRadius: 12, background: 'var(--card)', color: 'var(--primary)', border: '1px solid var(--primary)', fontSize: 13, fontWeight: 500, cursor: 'pointer', transition: 'all 150ms ease', fontFamily: 'inherit', marginBottom: 10 }}
              >
                Ver centro <ArrowRight size={13} />
              </button>

              {/* Admin actions */}
              <div style={{ display: 'flex', gap: 6, paddingTop: 10, borderTop: '1px solid var(--border-soft)' }}>
                <button
                  onClick={() => toast.info('En producción: invita a un administrador al centro')}
                  className="centro-action-btn"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 10px', borderRadius: 8, border: '1px solid var(--border-soft)', background: 'transparent', color: 'var(--muted-foreground)', fontSize: 12, fontWeight: 500, cursor: 'pointer', transition: 'all 150ms ease', fontFamily: 'inherit', flex: 1, justifyContent: 'center' }}
                >
                  <UserPlus size={13} /> Invitar admin
                </button>
                <button
                  onClick={() => toast.info(`En producción: ${c.is_active ? 'desactiva' : 'activa'} el centro "${c.city}"`)}
                  className="centro-action-btn"
                  title={c.is_active ? 'Desactivar' : 'Activar'}
                  style={{ width: 32, height: 32, borderRadius: 8, border: '1px solid var(--border-soft)', background: 'transparent', color: c.is_active ? '#34C759' : 'var(--muted-foreground)', cursor: 'pointer', display: 'grid', placeItems: 'center', transition: 'all 150ms ease' }}
                >
                  {c.is_active ? <ToggleRight size={16} /> : <ToggleLeft size={16} />}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  )
}
