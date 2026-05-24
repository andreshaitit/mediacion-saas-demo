'use client'

import { useState } from 'react'
import { ShieldCheck, UserPlus, Search, Mail } from 'lucide-react'
import { toast } from 'sonner'
import { USERS, ROLE_LABELS } from '@/lib/mock-data'

const roleOrder = ['platform_owner', 'super_admin', 'center_admin', 'center_user']

export default function AdminPage() {
  const [search, setSearch] = useState('')

  const filtered = USERS.filter(u =>
    !search.trim() ||
    `${u.first_name} ${u.last_name}`.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase()) ||
    (u.center_name ?? '').toLowerCase().includes(search.toLowerCase())
  )

  const sorted = [...filtered].sort((a, b) => roleOrder.indexOf(a.role) - roleOrder.indexOf(b.role))

  return (
    <div className="max-w-5xl w-full">
      {/* Header */}
      <div style={{ marginBottom: 28, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.025em', margin: 0, display: 'flex', alignItems: 'center', gap: 12 }}>
            Personal
            <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: 26, height: 24, padding: '0 8px', borderRadius: 999, background: 'var(--primary-tint)', color: 'var(--primary)', fontSize: 12, fontWeight: 600 }}>
              {USERS.length}
            </span>
          </h1>
          <p style={{ color: 'var(--muted-foreground)', fontSize: 14, marginTop: 4 }}>Todos los usuarios de la plataforma.</p>
        </div>
        <button
          onClick={() => toast.info('En producción: envía una invitación por email a un nuevo usuario')}
          style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '10px 16px', borderRadius: 12, background: 'var(--primary)', color: '#fff', fontSize: 13, fontWeight: 500, border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}
        >
          <UserPlus size={15} /> Invitar usuario
        </button>
      </div>

      {/* Search */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <div style={{ position: 'relative', flex: 1, maxWidth: 360 }}>
          <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted-foreground)', pointerEvents: 'none' }} />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Buscar usuario..."
            style={{ width: '100%', padding: '10px 14px 10px 36px', borderRadius: 12, border: '1px solid var(--border)', background: 'var(--card)', color: 'var(--foreground)', fontSize: 13, outline: 'none', fontFamily: 'inherit' }}
          />
        </div>
      </div>

      {/* Table */}
      <div style={{ background: 'var(--card)', borderRadius: 16, border: '1px solid var(--border-soft)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
        <div className="overflow-x-auto">
          <table className="w-full text-[13px]">
            <thead>
              <tr>
                {['Usuario', 'Email', 'Rol', 'Centro', 'Estado'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-[11.5px] font-semibold uppercase tracking-[0.06em] border-b whitespace-nowrap"
                    style={{ color: 'var(--muted-foreground)', background: 'color-mix(in srgb, var(--muted) 40%, transparent)' }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sorted.map((u, i) => {
                const initials = `${u.first_name[0]}${u.last_name[0]}`.toUpperCase()
                const roleTone = {
                  platform_owner: { bg: 'rgba(212,43,50,0.10)', color: '#D42B32' },
                  super_admin:    { bg: 'rgba(175,82,222,0.12)', color: '#AF52DE' },
                  center_admin:   { bg: 'rgba(37,99,235,0.10)', color: '#2563EB' },
                  center_user:    { bg: 'rgba(16,185,129,0.10)', color: '#10B981' },
                }[u.role]

                return (
                  <tr key={u.id} style={{ borderBottom: i < sorted.length - 1 ? '1px solid var(--border-soft)' : 'none' }}>
                    <td className="px-4 py-[14px]">
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ width: 32, height: 32, borderRadius: '50%', flexShrink: 0, background: 'var(--primary-tint)', color: 'var(--primary)', display: 'grid', placeItems: 'center', fontSize: 11, fontWeight: 600, letterSpacing: '0.02em' }}>
                          {initials}
                        </div>
                        <span style={{ fontWeight: 500 }}>{u.first_name} {u.last_name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-[14px]">
                      <button
                        onClick={() => toast.info('En producción: envía un email de reenvío de invitación')}
                        style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: 'var(--muted-foreground)', fontSize: 13, background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit', padding: 0 }}
                      >
                        <Mail size={12} /> {u.email}
                      </button>
                    </td>
                    <td className="px-4 py-[14px]">
                      <span style={{ fontSize: 11, fontWeight: 500, padding: '3px 9px', borderRadius: 999, background: roleTone.bg, color: roleTone.color }}>
                        {ROLE_LABELS[u.role]}
                      </span>
                    </td>
                    <td className="px-4 py-[14px]" style={{ color: 'var(--muted-foreground)' }}>
                      {u.center_name ?? <span style={{ opacity: 0.5 }}>—</span>}
                    </td>
                    <td className="px-4 py-[14px]">
                      <span style={{ fontSize: 11, fontWeight: 500, padding: '3px 9px', borderRadius: 999, background: u.approval_status === 'approved' ? 'rgba(16,185,129,0.10)' : 'rgba(255,149,0,0.12)', color: u.approval_status === 'approved' ? '#058A2A' : '#B86A00' }}>
                        {u.approval_status === 'approved' ? 'Aprobado' : 'Pendiente'}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <div style={{ padding: '12px 20px', borderTop: '1px solid var(--border-soft)', fontSize: 12, color: 'var(--muted-foreground)' }}>
          {sorted.length} de {USERS.length} usuarios
        </div>
      </div>
    </div>
  )
}
