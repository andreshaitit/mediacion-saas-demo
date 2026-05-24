import {
  Building2, Users, CalendarCheck, TrendingUp, Bell, Download,
  ArrowRight, FolderOpen, Calendar, Activity,
} from 'lucide-react'
import Link from 'next/link'
import {
  CASES, HEARINGS, CENTERS, ACTIVITY_LOGS,
  fmtShortDate, fmtTime, relativeTime, ACTION_LABELS, NOTIF_CHIP,
} from '@/lib/mock-data'

// ─── Sub-componentes ──────────────────────────────────────────────────────────

type Tone = 'blue' | 'amber' | 'emerald' | 'violet'
const TONES: Record<Tone, { bg: string; fg: string }> = {
  blue:    { bg: 'rgba(37,99,235,0.10)',   fg: '#2563EB' },
  amber:   { bg: 'rgba(255,149,0,0.12)',   fg: '#B86A00' },
  emerald: { bg: 'rgba(16,185,129,0.12)',  fg: '#10B981' },
  violet:  { bg: 'rgba(175,82,222,0.12)',  fg: '#AF52DE' },
}

function StatCard({ icon: Icon, tone, value, label, delta, deltaUp = true }: {
  icon: React.ComponentType<{ size?: number }>
  tone: Tone; value: number; label: string; delta?: string | null; deltaUp?: boolean
}) {
  const { bg, fg } = TONES[tone]
  return (
    <div style={{ background: 'var(--card)', borderRadius: 16, border: '1px solid var(--border-soft)', padding: 20, boxShadow: 'var(--shadow-sm)' }}>
      <div style={{ width: 40, height: 40, borderRadius: 10, background: bg, color: fg, display: 'grid', placeItems: 'center', marginBottom: 16 }}>
        <Icon size={20} />
      </div>
      <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.1, fontVariantNumeric: 'tabular-nums' }}>
        {value.toLocaleString('es-AR')}
      </div>
      <div style={{ color: 'var(--muted-foreground)', fontSize: 13, marginTop: 4 }}>{label}</div>
      {delta && (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, marginTop: 12, fontSize: 12, fontWeight: 500, color: deltaUp ? '#058A2A' : 'var(--muted-foreground)' }}>
          <TrendingUp size={13} />{delta}
        </div>
      )}
    </div>
  )
}

function CardShell({ title, subtitle, linkLabel = 'Ver todos', href, children }: {
  title: string; subtitle: string; linkLabel?: string; href?: string; children: React.ReactNode
}) {
  return (
    <div style={{ background: 'var(--card)', borderRadius: 16, border: '1px solid var(--border-soft)', boxShadow: 'var(--shadow-sm)' }}>
      <div style={{ padding: '18px 20px', borderBottom: '1px solid var(--border-soft)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: 15, fontWeight: 600 }}>{title}</div>
          <div style={{ fontSize: 12, color: 'var(--muted-foreground)', marginTop: 2 }}>{subtitle}</div>
        </div>
        {href && (
          <Link href={href} style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 13, fontWeight: 500, color: 'var(--muted-foreground)', textDecoration: 'none' }}>
            {linkLabel} <ArrowRight size={13} />
          </Link>
        )}
      </div>
      {children}
    </div>
  )
}

// ─── Página ───────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const now = new Date()
  const monthName = now.toLocaleDateString('es-AR', { month: 'long' })

  const upcoming = HEARINGS.filter(h => new Date(h.starts_at) >= now).slice(0, 5)
  const recent   = [...CASES].sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, 5)
  const hearingsThisMonth = HEARINGS.filter(h => {
    const d = new Date(h.starts_at)
    return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth()
  }).length

  const totalUsers = 17

  return (
    <>
      <style>{`.dash-link:hover { color: var(--primary) !important; } .list-row:hover { background: var(--surface-2) !important; }`}</style>

      {/* Header */}
      <div style={{ marginBottom: 28, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.025em', margin: 0 }}>Dashboard</h1>
          <p style={{ color: 'var(--muted-foreground)', fontSize: 14, marginTop: 4 }}>Resumen de actividad de la plataforma.</p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button style={{ width: 36, height: 36, borderRadius: 12, background: 'var(--card)', color: 'var(--muted-foreground)', border: '1px solid var(--border-soft)', display: 'grid', placeItems: 'center', cursor: 'pointer' }}>
            <Bell size={16} />
          </button>
          <button style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '9px 16px', borderRadius: 12, background: 'var(--card)', color: 'var(--primary)', border: '1px solid var(--primary)', fontSize: 13, fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit' }}>
            <Download size={14} /> Reporte mensual
          </button>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4" style={{ marginBottom: 28 }}>
        <StatCard icon={Building2}     tone="blue"    value={CENTERS.filter(c => c.is_active).length} label="Centros activos"         delta="+1 este mes" />
        <StatCard icon={FolderOpen}    tone="amber"   value={CASES.length}                            label="Expedientes totales"     delta="+3 este mes" />
        <StatCard icon={CalendarCheck} tone="emerald" value={hearingsThisMonth}                       label={`Audiencias en ${monthName}`} delta="+2 vs. mes anterior" />
        <StatCard icon={Users}         tone="violet"  value={totalUsers}                              label="Usuarios activos" />
      </div>

      {/* Expedientes + Audiencias */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4" style={{ marginBottom: 16 }}>

        <CardShell title="Últimos expedientes" subtitle="Movimientos recientes en todos los centros" linkLabel="Ver todos" href="/demo/expedientes">
          {recent.map((c, i) => (
            <div key={c.id} className="list-row"
              style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 20px', borderBottom: i < recent.length - 1 ? '1px solid var(--border-soft)' : 'none', transition: 'background 100ms ease' }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--primary-tint)', color: 'var(--primary)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                <FolderOpen size={16} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 500, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontFamily: 'var(--font-mono), monospace', fontSize: 12, color: 'var(--muted-foreground)', flexShrink: 0 }}>{c.case_number}</span>
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.title}</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted-foreground)', marginTop: 2 }}>
                  {c.hearings_count} audiencia{c.hearings_count !== 1 ? 's' : ''} · {c.center_name}
                </div>
              </div>
              <div style={{ fontSize: 12, color: 'var(--muted-foreground)', flexShrink: 0 }}>{fmtShortDate(c.created_at)}</div>
            </div>
          ))}
        </CardShell>

        <CardShell title="Próximas audiencias" subtitle="Esta y la próxima semana" linkLabel="Calendario" href="/demo/calendario">
          {upcoming.length === 0 ? (
            <div style={{ padding: '40px 20px', textAlign: 'center', fontSize: 13, color: 'var(--muted-foreground)' }}>No hay audiencias próximas.</div>
          ) : upcoming.map((h, i) => {
            const isJoint = h.type === 'joint'
            const notif = NOTIF_CHIP[h.notification_status] ?? NOTIF_CHIP.not_sent
            return (
              <div key={h.id} className="list-row"
                style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 20px', borderBottom: i < upcoming.length - 1 ? '1px solid var(--border-soft)' : 'none', transition: 'background 100ms ease' }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, display: 'grid', placeItems: 'center', flexShrink: 0, background: isJoint ? 'rgba(37,99,235,0.10)' : 'rgba(175,82,222,0.12)', color: isJoint ? '#2563EB' : '#AF52DE' }}>
                  <Calendar size={16} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{h.case_title}</div>
                  <div style={{ fontSize: 12, color: 'var(--muted-foreground)', marginTop: 2, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ fontFamily: 'monospace', fontSize: 11 }}>{h.case_number}</span>
                    <span>·</span>
                    <span>{h.center_name}</span>
                  </div>
                </div>
                <div style={{ flexShrink: 0, textAlign: 'right' }}>
                  <div style={{ fontSize: 12, fontWeight: 500 }}>{fmtShortDate(h.starts_at)}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted-foreground)', fontFamily: 'monospace' }}>{fmtTime(h.starts_at)}</div>
                </div>
              </div>
            )
          })}
        </CardShell>
      </div>

      {/* Centros + Actividad */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        <CardShell title="Centros activos" subtitle="Municipios suscriptos" href="/demo/centros">
          {CENTERS.map((c, i) => (
            <Link key={c.id} href="/demo/centros" className="list-row"
              style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 20px', borderBottom: i < CENTERS.length - 1 ? '1px solid var(--border-soft)' : 'none', textDecoration: 'none', color: 'inherit', transition: 'background 100ms ease' }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'var(--primary-tint)', color: 'var(--primary)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                <Building2 size={16} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{c.name}</div>
                <div style={{ fontSize: 12, color: 'var(--muted-foreground)', marginTop: 2 }}>{c.city}, {c.province}</div>
              </div>
              <span style={{ fontSize: 11, fontWeight: 500, padding: '3px 9px', borderRadius: 999, flexShrink: 0, background: c.is_active ? 'rgba(16,185,129,0.12)' : 'var(--surface-2)', color: c.is_active ? '#058A2A' : 'var(--muted-foreground)' }}>
                {c.is_active ? 'Activo' : 'Inactivo'}
              </span>
            </Link>
          ))}
        </CardShell>

        <CardShell title="Actividad reciente" subtitle="Últimas acciones del sistema" href="/demo/logs">
          {ACTIVITY_LOGS.map((a, i) => {
            const initials = a.user_name.split(' ').map(s => s[0]).join('').slice(0, 2).toUpperCase()
            return (
              <div key={a.id}
                style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 20px', borderBottom: i < ACTIVITY_LOGS.length - 1 ? '1px solid var(--border-soft)' : 'none' }}>
                <div style={{ width: 32, height: 32, borderRadius: '50%', flexShrink: 0, background: 'var(--primary-tint)', color: 'var(--primary)', display: 'grid', placeItems: 'center', fontSize: 11, fontWeight: 600 }}>
                  {initials}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    <span style={{ fontWeight: 600 }}>{a.user_name}</span>
                    <span style={{ color: 'var(--muted-foreground)' }}> {ACTION_LABELS[a.action] ?? a.action}</span>
                  </div>
                  {a.entity_label && (
                    <div style={{ fontSize: 12, color: 'var(--muted-foreground)', marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {a.entity_label}{a.center_name && ` · ${a.center_name}`}
                    </div>
                  )}
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted-foreground)', flexShrink: 0, whiteSpace: 'nowrap' }}>
                  {relativeTime(a.created_at)}
                </div>
              </div>
            )
          })}
        </CardShell>
      </div>
    </>
  )
}
