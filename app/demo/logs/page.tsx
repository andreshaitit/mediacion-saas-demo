import { Activity } from 'lucide-react'
import { ACTIVITY_LOGS, ACTION_LABELS, relativeTime } from '@/lib/mock-data'

export default function LogsPage() {
  return (
    <div className="max-w-3xl w-full">
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.025em', margin: 0 }}>Actividad</h1>
        <p style={{ color: 'var(--muted-foreground)', fontSize: 14, marginTop: 4 }}>Historial de acciones en la plataforma.</p>
      </div>

      <div style={{ background: 'var(--card)', borderRadius: 16, border: '1px solid var(--border-soft)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden' }}>
        <div style={{ padding: '18px 20px', borderBottom: '1px solid var(--border-soft)' }}>
          <div style={{ fontSize: 15, fontWeight: 600 }}>Registro de actividad</div>
          <div style={{ fontSize: 12, color: 'var(--muted-foreground)', marginTop: 2 }}>Últimas acciones del sistema (demo — últimas {ACTIVITY_LOGS.length})</div>
        </div>

        {ACTIVITY_LOGS.map((a, i) => {
          const initials = a.user_name.split(' ').map(s => s[0]).join('').slice(0, 2).toUpperCase()
          const actionLabel = ACTION_LABELS[a.action] ?? a.action
          return (
            <div key={a.id} style={{ display: 'flex', alignItems: 'flex-start', gap: 14, padding: '16px 20px', borderBottom: i < ACTIVITY_LOGS.length - 1 ? '1px solid var(--border-soft)' : 'none' }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', flexShrink: 0, background: 'var(--primary-tint)', color: 'var(--primary)', display: 'grid', placeItems: 'center', fontSize: 11, fontWeight: 600 }}>
                {initials}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13 }}>
                  <span style={{ fontWeight: 600 }}>{a.user_name}</span>
                  <span style={{ color: 'var(--muted-foreground)' }}> {actionLabel}</span>
                </div>
                {a.entity_label && (
                  <div style={{ fontSize: 12, color: 'var(--muted-foreground)', marginTop: 3, fontFamily: 'var(--font-mono), monospace' }}>
                    {a.entity_label}
                  </div>
                )}
                {a.center_name && (
                  <div style={{ marginTop: 5, display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11, fontWeight: 500, padding: '2px 8px', borderRadius: 999, background: 'var(--primary-tint)', color: 'var(--primary)' }}>
                    {a.center_name}
                  </div>
                )}
              </div>
              <div style={{ fontSize: 12, color: 'var(--muted-foreground)', flexShrink: 0, whiteSpace: 'nowrap', marginTop: 1 }}>
                {relativeTime(a.created_at)}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
