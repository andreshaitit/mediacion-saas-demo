'use client'

import dynamic from 'next/dynamic'

const Toaster = dynamic(
  () => import('sonner').then(m => ({ default: m.Toaster })),
  { ssr: false }
)

export function ToasterClient() {
  return (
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
  )
}
