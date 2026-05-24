import Link from 'next/link'
import { Building2, FolderOpen, Calendar, Shield, ArrowRight, Github, ExternalLink } from 'lucide-react'

const ScalesIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 18V8l4-4 5 5 5-5 4 4v10" />
    <path d="M12 9v9" />
  </svg>
)

const features = [
  {
    icon: Building2,
    title: 'Multi-tenant',
    desc: 'Cada municipio es un tenant aislado. Datos, usuarios y configuración completamente separados por Row-Level Security en PostgreSQL.',
    tone: 'blue' as const,
  },
  {
    icon: Shield,
    title: 'RBAC completo',
    desc: 'Cuatro niveles: propietario de plataforma, ministerio (auditor), admin de centro y mediador. Acceso granular por rol en cada operación.',
    tone: 'violet' as const,
  },
  {
    icon: FolderOpen,
    title: 'Expedientes',
    desc: 'Gestión completa de casos con adjuntos PDF en Supabase Storage, búsqueda en tiempo real y exportación a CSV.',
    tone: 'amber' as const,
  },
  {
    icon: Calendar,
    title: 'Audiencias',
    desc: 'Calendario con vistas mes / semana / día, gestión de notificaciones y bloqueo automático por feriados del centro.',
    tone: 'emerald' as const,
  },
]

const toneMap = {
  blue:    { bg: 'rgba(37,99,235,0.10)',   fg: '#2563EB' },
  violet:  { bg: 'rgba(175,82,222,0.12)',  fg: '#AF52DE' },
  amber:   { bg: 'rgba(255,149,0,0.12)',   fg: '#B86A00' },
  emerald: { bg: 'rgba(16,185,129,0.12)',  fg: '#10B981' },
}

const stack = ['Next.js 15', 'TypeScript', 'Tailwind CSS v4', 'Supabase', 'PostgreSQL + RLS', 'Resend']

export default function LandingPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--background)', color: 'var(--foreground)' }}>

      {/* ── Nav ── */}
      <nav style={{ padding: '18px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-soft)', background: 'rgba(245,245,247,0.85)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', position: 'sticky', top: 0, zIndex: 50 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 700, fontSize: 18, color: 'var(--foreground)', letterSpacing: '0.01em' }}>
          <span style={{ color: 'var(--primary)' }}><ScalesIcon /></span>
          MEDI<span style={{ color: '#D42B32' }}>ACIÓN</span>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <a
            href="https://github.com"
            target="_blank" rel="noopener noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 14px', borderRadius: 10, border: '1px solid var(--border)', color: 'var(--muted-foreground)', fontSize: 13, fontWeight: 500, textDecoration: 'none', transition: 'all 150ms ease' }}
          >
            <Github size={14} /> GitHub
          </a>
          <Link
            href="/demo/dashboard"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '8px 16px', borderRadius: 10, background: 'var(--primary)', color: '#fff', fontSize: 13, fontWeight: 600, textDecoration: 'none' }}
          >
            Ver demo <ArrowRight size={14} />
          </Link>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section style={{ maxWidth: 960, margin: '0 auto', padding: '80px 40px 64px', textAlign: 'center' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          padding: '6px 16px', borderRadius: 999,
          background: 'var(--primary-tint)', color: 'var(--primary)',
          fontSize: 12, fontWeight: 600, marginBottom: 28,
          letterSpacing: '0.06em', textTransform: 'uppercase',
        }}>
          SaaS · Sector Público · Argentina
        </div>

        <h1 style={{ fontSize: 'clamp(36px, 5vw, 60px)', fontWeight: 800, letterSpacing: '-0.04em', lineHeight: 1.1, marginBottom: 22 }}>
          Gestión digital para<br />
          <span style={{ color: 'var(--primary)' }}>Centros de Mediación</span>
        </h1>

        <p style={{ fontSize: 18, color: 'var(--muted-foreground)', maxWidth: 560, margin: '0 auto 40px', lineHeight: 1.7 }}>
          Plataforma multi-tenant que digitaliza la gestión de expedientes, audiencias y personal en centros municipales de mediación.
        </p>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 48 }}>
          <Link
            href="/demo/dashboard"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 28px', borderRadius: 14, background: 'var(--primary)', color: '#fff', fontSize: 15, fontWeight: 600, textDecoration: 'none', boxShadow: '0 4px 14px rgba(29,54,108,0.30)' }}
          >
            Explorar demo <ArrowRight size={16} />
          </Link>
          <a
            href="https://github.com"
            target="_blank" rel="noopener noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 28px', borderRadius: 14, border: '1px solid var(--border)', color: 'var(--foreground)', fontSize: 15, fontWeight: 500, textDecoration: 'none', background: 'var(--card)' }}
          >
            <Github size={16} /> Ver código
          </a>
        </div>

        {/* Tech stack */}
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
          {stack.map(tech => (
            <span key={tech} style={{ padding: '5px 13px', borderRadius: 999, border: '1px solid var(--border)', fontSize: 12, color: 'var(--muted-foreground)', background: 'var(--card)', fontWeight: 500 }}>
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '0 40px 80px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: 16 }}>
          {features.map(({ icon: Icon, title, desc, tone }) => {
            const { bg, fg } = toneMap[tone]
            return (
              <div key={title} style={{ background: 'var(--card)', borderRadius: 18, border: '1px solid var(--border-soft)', padding: 28, boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ width: 48, height: 48, borderRadius: 13, background: bg, color: fg, display: 'grid', placeItems: 'center', marginBottom: 18 }}>
                  <Icon size={22} />
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 10, letterSpacing: '-0.01em' }}>{title}</h3>
                <p style={{ fontSize: 13.5, color: 'var(--muted-foreground)', lineHeight: 1.65 }}>{desc}</p>
              </div>
            )
          })}
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section style={{ maxWidth: 1100, margin: '0 auto', padding: '0 40px 80px' }}>
        <div style={{ background: 'var(--primary)', borderRadius: 22, padding: '52px 40px', textAlign: 'center', color: '#fff', boxShadow: '0 8px 32px rgba(29,54,108,0.25)' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '5px 14px', borderRadius: 999, background: 'rgba(255,255,255,0.12)', fontSize: 12, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 20 }}>
            <ExternalLink size={12} /> Demo interactiva
          </div>
          <h2 style={{ fontSize: 30, fontWeight: 800, letterSpacing: '-0.03em', marginBottom: 12 }}>¿Querés ver la app en acción?</h2>
          <p style={{ fontSize: 15, opacity: 0.78, marginBottom: 32, maxWidth: 440, margin: '0 auto 32px' }}>
            La demo usa datos ficticios y está lista para explorar sin login ni configuración.
          </p>
          <Link
            href="/demo/dashboard"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '13px 26px', borderRadius: 13, background: '#fff', color: 'var(--primary)', fontSize: 15, fontWeight: 700, textDecoration: 'none' }}
          >
            Explorar demo <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer style={{ borderTop: '1px solid var(--border-soft)', padding: '24px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, fontSize: 14 }}>
          <span style={{ color: 'var(--primary)' }}><ScalesIcon /></span>
          MEDI<span style={{ color: '#D42B32' }}>ACIÓN</span>
        </div>
        <p style={{ fontSize: 13, color: 'var(--muted-foreground)' }}>
          Desarrollado por <strong style={{ color: 'var(--foreground)' }}>Andrés Haitit</strong> · Demo de portfolio
        </p>
      </footer>
    </div>
  )
}
