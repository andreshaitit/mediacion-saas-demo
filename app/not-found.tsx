import Link from 'next/link'

export default function NotFound() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, background: 'var(--background)', color: 'var(--foreground)', textAlign: 'center', padding: 24 }}>
      <div style={{ fontSize: 64, fontWeight: 800, letterSpacing: '-0.04em', color: 'var(--primary)', lineHeight: 1 }}>404</div>
      <h1 style={{ fontSize: 22, fontWeight: 700, margin: 0 }}>Página no encontrada</h1>
      <p style={{ fontSize: 14, color: 'var(--muted-foreground)', margin: 0 }}>La ruta que buscás no existe en esta demo.</p>
      <Link href="/" style={{ marginTop: 8, display: 'inline-flex', alignItems: 'center', gap: 6, padding: '10px 20px', borderRadius: 12, background: 'var(--primary)', color: '#fff', fontSize: 13, fontWeight: 600, textDecoration: 'none' }}>
        Volver al inicio
      </Link>
    </div>
  )
}
