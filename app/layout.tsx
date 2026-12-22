import type { Metadata } from 'next';
import { Geist, Geist_Mono, Space_Grotesk } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const geist = Geist({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-geist',
  display: 'swap',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-geist-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Maruti Suzuki Custom Spec Showcase',
  description:
    'Swiss-grid automotive specification showcase and modular configurator for Maruti Suzuki NEXA vehicles: Jimny AllGrip Pro, Grand Vitara Hybrid, and FRONX 1.0L Turbo.',
  openGraph: {
    title: 'Maruti Suzuki Custom Spec Showcase',
    description:
      'Configure variants, finishes, engineering specs, and factory-fitted NEXA accessories for Jimny 4x4, Grand Vitara Hybrid, and FRONX Turbo.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Maruti Suzuki Custom Spec Showcase',
    description:
      'Configure variants, finishes, engineering specs, and factory-fitted NEXA accessories for Jimny 4x4, Grand Vitara Hybrid, and FRONX Turbo.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${geist.variable} ${geistMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-surface text-on-surface font-body antialiased selection:bg-secondary selection:text-on-secondary"
      >
        {children}
      </body>
    </html>
  );
}
