import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { indexablePaths, siteOrigin } from './src/config/seo.ts';
import tailwindcss from '@tailwindcss/vite';
import { loadEnv } from 'vite';
import { writeFile } from 'node:fs/promises';
const env = {
  ...loadEnv(process.env.NODE_ENV || 'production', process.cwd(), ''),
  ...process.env,
};
const approved =
  env.PUBLIC_COMMERCIAL_AUTHORIZED === 'true' &&
  env.PUBLIC_INDEXING_ENABLED === 'true';
const site = siteOrigin(env.PUBLIC_SITE_URL || 'https://consultores.example');
if (
  approved &&
  (!site.startsWith('https://') || new URL(site).hostname.endsWith('.example'))
) {
  throw new Error('La indexación requiere un dominio HTTPS real y autorizado.');
}
export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  redirects: {
    '/contacto/': { destination: '/productos/', status: 301 },
    '/legal/cookies/': { destination: '/', status: 301 },
    '/legal/terminos/': { destination: '/', status: 301 },
    '/sobre-mi/': {
      destination: '/productos/',
      status: 301,
    },
    '/sobre-immunotec/': {
      destination: '/ciencia/',
      status: 301,
    },
    '/ciencia/que-es-el-glutation/': {
      destination: '/ciencia/',
      status: 301,
    },
    '/blog/': {
      destination: '/ciencia/',
      status: 301,
    },
    '/blog/que-es-el-glutation/': {
      destination: '/ciencia/',
      status: 301,
    },
    '/blog/proteina-suero-sin-desnaturalizar/': {
      destination: '/ciencia/',
      status: 301,
    },
    '/blog/original-vs-platinum/': {
      destination: '/productos/',
      status: 301,
    },
    '/blog/antioxidantes-estres-oxidativo/': {
      destination: '/ciencia/',
      status: 301,
    },
    '/blog/como-funciona-venta-directa/': {
      destination: '/oportunidad-de-negocio/',
      status: 301,
    },
    '/blog/evaluar-negocio-consultoria/': {
      destination: '/oportunidad-de-negocio/',
      status: 301,
    },
  },
  integrations: [
    ...(approved
      ? [
          sitemap({
            filter: (page) => indexablePaths.has(new URL(page).pathname),
          }),
        ]
      : []),
    {
      name: 'consultores-security-headers',
      hooks: {
        'astro:build:done': async ({ dir }) => {
          await writeFile(
            new URL('_headers', dir),
            `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n  X-Frame-Options: DENY\n${approved ? '' : '  X-Robots-Tag: noindex, nofollow\n'}\n/_astro/*\n  Cache-Control: public, max-age=31536000, immutable\n\n/images/*\n  Cache-Control: public, max-age=86400, stale-while-revalidate=604800\n`,
          );
        },
      },
    },
  ],
  vite: { plugins: [tailwindcss()] },
  devToolbar: { enabled: false },
});
