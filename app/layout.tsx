
import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://pizzas-armengol-landing-page.vercel.app'),

  title: 'Pizzas Armengol | 70 CM de Puro Sabor',

  description:
    'Pizzas artesanales hechas al horno de leña, con masa de fermentación lenta, 70 cm de puro sabor y el Club Armengol.',

  generator: 'v0.app',

  openGraph: {
    type: 'website',
    locale: 'es_AR',
    url: '/',
    siteName: 'Pizzas Armengol',
    title: 'Pizzas Armengol | 70 CM de Puro Sabor',
    description:
      'Descubrí nuestras pizzas artesanales de 70 cm, hechas al horno de leña. 70 cm de puro sabor.',
    images: [
      {
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: 'Pizzas Armengol - 70 cm de puro sabor',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Pizzas Armengol | 70 CM de Puro Sabor',
    description:
      'Pizzas artesanales hechas al horno de leña. 70 cm de puro sabor.',
    images: ['/opengraph-image.png'],
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#171210',
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
