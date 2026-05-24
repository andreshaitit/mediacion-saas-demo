import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { Toaster } from 'sonner'
import './globals.css'

const inter = Inter({ variable: '--font-inter', subsets: ['latin'] })
const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono', subsets: ['latin'], weight: ['400', '500', '600'],
})

export const metadata: Metadata = {
  title: 'Mediación SaaS — Demo',
  description: 'Demo interactiva de la plataforma SaaS de gestión para Centros de Mediación Municipal.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}>
      <body className="min-h-full bg-background text-foreground">
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              borderRadius: '9999px',
              padding: '12px 20px 12px 14px',
              fontSize: '13px',
              fontWeight: '500',
              background: 'rgba(28,28,30,0.88)',
              color: '#F5F5F7',
              border: 'none',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.28)',
            },
          }}
        />
      </body>
    </html>
  )
}
