import '@fontsource/ibm-plex-sans/latin-400.css';
import '@fontsource/ibm-plex-sans/latin-500.css';
import '@fontsource/ibm-plex-sans/latin-600.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import '@fontsource/ibm-plex-mono/latin-600.css';
import '@fontsource/newsreader/latin-500.css';
import '@/styles/tokens.css';
import '@/styles/base.css';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { FaixaDemo } from '@/components/FaixaDemo';
import { temaDoCookie } from '@/lib/tema-servidor';

// Versão estática para o portfólio (npm run exportar:demo): faixa de demonstração e fora dos buscadores.
const estatico = process.env.COLETA_ESTATICO === '1';

export const metadata: Metadata = {
  title: { default: 'Coleta', template: '%s · Coleta' },
  description: 'Documentos mensais dos clientes do escritório de contabilidade, pedidos, recebidos e organizados.',
  ...(estatico ? { robots: { index: false, follow: false } } : {}),
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f4f1ea' },
    { media: '(prefers-color-scheme: dark)', color: '#191b1c' },
  ],
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const tema = await temaDoCookie();
  return (
    <html lang="pt-BR" data-tema={tema}>
      <body>
        {estatico && <FaixaDemo voltar={process.env.COLETA_VOLTAR ?? '/#cases'} />}
        {children}
      </body>
    </html>
  );
}
