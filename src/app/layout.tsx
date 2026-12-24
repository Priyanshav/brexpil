import type { Metadata, Viewport } from 'next';
import { Manrope, Inter, IBM_Plex_Sans, Lora } from 'next/font/google';
import './globals.css';
import { AppStateProvider } from '@/components/providers/AppStateProvider';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  weight: ['500', '600', '700', '800'],
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const ibmPlex = IBM_Plex_Sans({
  subsets: ['latin'],
  variable: '--font-ibm-plex',
  weight: ['400', '500', '600'],
  display: 'swap',
});

const lora = Lora({
  subsets: ['latin'],
  variable: '--font-lora',
  weight: ['500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Brexpil™ | Alteus – Cilapam Division',
  description:
    'Brexpil information centre for registered medical practitioners in psychiatry and neurology.',
  robots: {
    index: false,
    follow: false,
    noarchive: true,
    nocache: true,
  },
  referrer: 'no-referrer',
  icons: {
    icon: '/assets/mark.svg',
  },
};

export const viewport: Viewport = {
  themeColor: '#FFFFFF',
  width: 'device-width',
  initialScale: 1,
};

// Prevent theme flash before hydration — strictly defaults to Clinical White regardless of OS preference.
const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('brexpil-theme');document.documentElement.setAttribute('data-theme',t==='eucalyptus-green'?'eucalyptus-green':'clinical-white');}catch(e){document.documentElement.setAttribute('data-theme','clinical-white');}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="clinical-white" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body
        className={`${manrope.variable} ${inter.variable} ${ibmPlex.variable} ${lora.variable} clinical-canvas antialiased`}
      >
        <AppStateProvider>{children}</AppStateProvider>
      </body>
    </html>
  );
}
