import { AppSidebar } from '@/components/layout/sidebar'
import { ToasterClient } from '@/components/layout/toaster'

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <AppSidebar />
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        {/* Demo banner */}
        <div style={{
          background: 'rgba(212,43,50,0.08)',
          borderBottom: '1px solid rgba(212,43,50,0.15)',
          padding: '8px 24px',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          fontSize: 12, fontWeight: 500, color: '#B02020',
        }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#D42B32', display: 'inline-block', flexShrink: 0 }} />
          MODO DEMO — Los datos son ficticios. En producción se conecta a Supabase con autenticación real y RLS.
        </div>
        <main style={{ flex: 1, padding: '32px 40px', maxWidth: 1280, width: '100%' }}>
          {children}
        </main>
      </div>
      <ToasterClient />
    </div>
  )
}
