// app/layout.tsx
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'COMIENZA SOFOM | Créditos Productivos para PyMEs',
  description: 'SOFOM regulada por CONDUSEF y supervisada por CNBV. Financiamiento ágil, transparente y responsable para tu empresa.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-MX">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={`${inter.className} bg-[#F4F6F8] text-gray-800 leading-relaxed`}>
        {children}
      </body>
    </html>
  );
}