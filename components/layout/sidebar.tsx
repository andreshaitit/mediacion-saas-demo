'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Calendar, FolderOpen, CalendarOff, ShieldCheck,
  Building2, LayoutDashboard, Activity,
} from 'lucide-react'

const ScalesIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 18V8l4-4 5 5 5-5 4 4v10" />
    <path d="M12 9v9" />
  </svg>
)

function NavItem({ href, label, icon: Icon, exact = false }: {
  href: string; label: string; icon: React.ComponentType<{ size?: number }>; exact?: boolean
}) {
  const pathname = usePathname()
  const active = exact ? pathname === href : pathname.startsWith(href)
  return (
    <Link
      href={href}
      className="sidebar-nav-item"
      data-active={active ? 'true' : undefined}
      style={{
        position: 'relative', display: 'flex', alignItems: 'center', gap: 12,
        padding: '10px 12px', borderRadius: 12, fontSize: 14, fontWeight: 500,
        color: active ? '#fff' : 'rgba(255,255,255,0.72)',
        background: active ? 'rgba(255,255,255,0.10)' : 'transparent',
        textDecoration: 'none', transition: 'background 150ms ease, color 150ms ease',
      }}
    >
      {active && (
        <span style={{ position: 'absolute', left: -14, top: 8, bottom: 8, width: 3, borderRadius: '0 3px 3px 0', background: '#D42B32' }} />
      )}
      <Icon size={18} />
      <span style={{ flex: 1 }}>{label}</span>
    </Link>
  )
}

export function AppSidebar() {
  return (
    <>
      <style>{`
        .sidebar-nav-item:hover { background: rgba(255,255,255,0.06) !important; color: #fff !important; }
        .sidebar-nav-item[data-active="true"]:hover { background: rgba(255,255,255,0.10) !important; }
      `}</style>

      <aside
        className="hidden md:flex flex-col"
        style={{
          width: 240, flexShrink: 0,
          background: 'var(--sidebar)',
          color: 'rgba(255,255,255,0.92)',
          padding: '20px 14px',
          position: 'sticky', top: 0, height: '100vh',
          overflow: 'visible',
        }}
      >
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '6px 8px 24px', fontWeight: 700, fontSize: 18, letterSpacing: '0.02em' }}>
          <div style={{ width: 32, height: 32, borderRadius: 9, flexShrink: 0, background: 'rgba(255,255,255,0.08)', display: 'grid', placeItems: 'center', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.12)' }}>
            <ScalesIcon />
          </div>
          <span>MEDI<span style={{ color: '#D42B32' }}>ACIÓN</span></span>
        </div>

        {/* Navigation */}
        <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2, overflowY: 'auto' }}>
          <div style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(255,255,255,0.40)', padding: '0 12px 8px' }}>
            Navegación
          </div>
          <NavItem href="/demo/dashboard"   label="Dashboard"   icon={LayoutDashboard} exact />
          <NavItem href="/demo/centros"     label="Centros"     icon={Building2} />
          <NavItem href="/demo/expedientes" label="Expedientes" icon={FolderOpen} />
          <NavItem href="/demo/calendario"  label="Calendario"  icon={Calendar} />
          <NavItem href="/demo/feriados"    label="Feriados"    icon={CalendarOff} />
          <NavItem href="/demo/admin"       label="Personal"    icon={ShieldCheck} />
          <NavItem href="/demo/logs"        label="Actividad"   icon={Activity} />
        </nav>

        {/* Demo user */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', marginTop: 8, paddingTop: 12, display: 'flex', flexDirection: 'column', gap: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px' }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
              background: 'linear-gradient(135deg, #D42B32, #C04812)',
              display: 'grid', placeItems: 'center',
              fontWeight: 600, fontSize: 13, color: '#fff', letterSpacing: '0.02em',
            }}>
              AH
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                Andrés Haitit
              </div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.50)', marginTop: 1 }}>Propietario</div>
            </div>
            <span style={{
              fontSize: 9, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase',
              background: 'rgba(212,43,50,0.25)', color: '#ff9090',
              border: '1px solid rgba(212,43,50,0.35)',
              padding: '3px 7px', borderRadius: 999, flexShrink: 0,
            }}>
              DEMO
            </span>
          </div>
        </div>
      </aside>
    </>
  )
}
