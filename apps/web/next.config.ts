import type { NextConfig } from 'next';

const cabecalhosSeguranca = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Permissions-Policy', value: 'camera=(self), microphone=(), geolocation=(), interest-cohort=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
];

// COLETA_ESTATICO=1 gera uma versão só de arquivos (pasta out/) para a demonstração no portfólio,
// servida em COLETA_BASE (ex.: /demos/coleta). Ali os cabeçalhos vêm do servidor do site.
const estatico = process.env.COLETA_ESTATICO === '1';

const config: NextConfig = estatico
  ? {
      output: 'export',
      basePath: process.env.COLETA_BASE ?? '',
      trailingSlash: true,
      poweredByHeader: false,
    }
  : {
      poweredByHeader: false,
      async headers() {
        return [{ source: '/:path*', headers: cabecalhosSeguranca }];
      },
    };

export default config;
