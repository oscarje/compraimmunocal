import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { canIndex, indexablePaths, siteOrigin } from './src/config/seo.ts';
import tailwindcss from '@tailwindcss/vite';
import { loadEnv } from 'vite';
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
const env = {
  ...loadEnv(process.env.NODE_ENV || 'production', process.cwd(), ''),
  ...process.env,
};
const site = siteOrigin(env.PUBLIC_SITE_URL);
const approved = canIndex(site);
if (approved && process.argv.includes('build')) {
  const missing = ['PUBLIC_ANALYTICS_ENABLED', 'PUBLIC_PRIVACY_APPROVED'].filter(
    (key) => env[key] !== 'true',
  );
  if (!/^GTM-[A-Z0-9]+$/.test(env.PUBLIC_GTM_ID?.trim() || ''))
    missing.push('PUBLIC_GTM_ID');
  if (missing.length)
    console.warn(
      `[GTM] Analítica desactivada o incompleta. Revisa las variables de compilación en Cloudflare: ${missing.join(', ')}.`,
    );
  else console.log('[GTM] Configuración lista. La carga requiere consentimiento.');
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
          // Astro can inline small modules. Permit only the exact build output.
          const hashes = new Set();
          for (const file of await readdir(dir, { recursive: true })) {
            if (!file.endsWith('.html')) continue;
            const html = await readFile(new URL(file, dir), 'utf8');
            for (const [, code] of html.matchAll(
              /<script type="module">([\s\S]*?)<\/script>/g,
            )) {
              hashes.add(
                `'sha256-${createHash('sha256').update(code).digest('base64')}'`,
              );
            }
          }
          await writeFile(
            new URL('_headers', dir),
            `/*\n  Content-Security-Policy: base-uri 'none'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; frame-src https://www.youtube-nocookie.com https://www.googletagmanager.com https://td.doubleclick.net https://www.facebook.com; script-src 'self' ${[...hashes].join(' ')} https://www.googletagmanager.com https://www.google-analytics.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://connect.facebook.net https://*.clarity.ms https://static.cloudflareinsights.com; connect-src 'self' https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com https://*.google.com https://www.googleadservices.com https://googleads.g.doubleclick.net https://pagead2.googlesyndication.com https://ad.doubleclick.net https://cloudflareinsights.com; upgrade-insecure-requests\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n  X-Frame-Options: DENY\n${approved ? '' : '  X-Robots-Tag: noindex, nofollow\n'}\n/_astro/*\n  Cache-Control: public, max-age=31536000, immutable\n\n/images/*\n  Cache-Control: public, max-age=86400, stale-while-revalidate=604800\n`,
          );
        },
      },
    },
  ],
  vite: { plugins: [tailwindcss()] },
  devToolbar: { enabled: false },
});
