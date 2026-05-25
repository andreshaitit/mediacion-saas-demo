import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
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
      </body>
    </html>
  )
}
