import { site } from '../config/site';
export function GET() {
  return new Response(
    site.indexing
      ? `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap-index.xml\n`
      : 'User-agent: *\nAllow: /\n',
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
}
