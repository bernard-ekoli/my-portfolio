import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { ThemeProvider } from '@/components/theme-provider'
import { SiteFooter } from '@/components/site-footer'
import { createPageMetadata } from '@/lib/seo'
import { getSiteUrl } from '@/lib/site-url'
import './globals.css'

const siteUrl = getSiteUrl()
const homeMetadata = createPageMetadata({
  title: 'Bernard Ekoli — Full-Stack & Applied AI Engineer',
  description:
    'Bernard Edet Ekoli is a Full-Stack & Applied AI Engineer building web applications, backend systems and AI-powered products.',
})

export const metadata: Metadata = {
  ...homeMetadata,
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  icons: {
    icon: '/developer-image.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
          storageKey="portfolio-theme"
        >
          {children}
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  )
}
