import type { Metadata, Viewport } from 'next';
import { Archivo_Black, DM_Sans } from 'next/font/google';
import './globals.css';
import { ServiceWorkerRegister } from '@/components/ServiceWorkerRegister';
import { CookieNotice } from '@/components/CookieNotice';
import { Analytics } from '@/components/Analytics';

const display = Archivo_Black({ subsets: ['latin'], weight: '400', variable: '--f-display', display: 'swap' });
const body = DM_Sans({ subsets: ['latin'], variable: '--f-body', display: 'swap' });

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
const iconVersion = 'pc-pages-1';

export const metadata: Metadata = {
  ...(process.env.NEXT_PUBLIC_SITE_URL ? { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL), alternates: { canonical: `${basePath}/` } } : {}),
  title: 'PC Pages | Landing pages sob medida, a partir de R$497',
  description: 'Landing pages com design próprio, texto de venda e pixel da Meta instalado. No ar em até 7 dias. Por Pedro Crisóstomo, em Fortaleza.',
  applicationName: 'PC Pages',
  keywords: ['landing page', 'criação de landing page', 'página de vendas', 'landing page para anúncios', 'PC Pages', 'Pedro Crisóstomo', 'Fortaleza'],
  openGraph: {
    type: 'website', locale: 'pt_BR', siteName: 'PC Pages',
    title: 'PC Pages | Pare de mandar clique para o link da bio',
    description: 'Landing pages sob medida, prontas para anunciar na Meta. A partir de R$497.',
    ...(process.env.NEXT_PUBLIC_SITE_URL ? { images: [{ url: `${basePath}/icons/icon-512.png`, width: 512, height: 512, alt: 'Marca PC Pages' }] } : {}),
  },
  twitter: { card: 'summary', title: 'PC Pages | Landing pages sob medida', description: 'Prontas para anunciar na Meta. A partir de R$497.' },
  manifest: `${basePath}/manifest.webmanifest`,
  formatDetection: { telephone: false },
  appleWebApp: { capable: true, statusBarStyle: 'black-translucent', title: 'PC Pages' },
  icons: {
    icon: [
      { url: `${basePath}/pc-pages-logo.svg?v=${iconVersion}`, type: 'image/svg+xml' },
      { url: `${basePath}/icons/icon-192.png?v=${iconVersion}`, sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: `${basePath}/icons/apple-touch-icon.png?v=${iconVersion}`, sizes: '180x180', type: 'image/png' }],
  },
};

export const viewport: Viewport = {
  themeColor: '#0A1626',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable}`}>
      <body>
        <ServiceWorkerRegister />
        {children}
        <CookieNotice />
        <Analytics />
      </body>
    </html>
  );
}
