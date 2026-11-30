import type { Metadata } from 'next'
import './globals.css'
import { Inter } from 'next/font/google'
import { headers } from 'next/headers'
import { AuthProvider } from '@/contexts/auth-context'
import { DirectionContract } from '@/components/design/DirectionContract'
import { LayoutWrapper } from '@/components/LayoutWrapper'
import { Toaster } from 'sonner'
import { QueryProvider } from '@/components/providers/QueryProvider'
import { WebVitalsReporter } from '@/components/observability/WebVitalsReporter'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-safemove',
})

export const metadata: Metadata = {
  title: 'SafeMove | Workspace profissional',
  description: 'Gestão privada de clientes para profissionais de saúde e movimento.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-light-32x32.png', sizes: '32x32', type: 'image/png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', sizes: '32x32', type: 'image/png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.png', type: 'image/png' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // headers() exige renderização por requisição para o nonce dos scripts do Next.
  const nonce = (await headers()).get('x-nonce') ?? undefined
  return (
    <html lang="pt-BR" nonce={nonce}>
      <body className={`${inter.variable} font-sans`}>
        <DirectionContract />
        <QueryProvider>
          <AuthProvider>
            <LayoutWrapper>{children}</LayoutWrapper>
          </AuthProvider>
        </QueryProvider>
        <Toaster position="top-right" richColors />
        <WebVitalsReporter />
      </body>
    </html>
  )
}
