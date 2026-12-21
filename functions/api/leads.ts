/** Optional Cloudflare Pages Function; fail-closed until a reviewed intake service is implemented.
 * This is intentionally not a fake success endpoint. Never emit generate_lead from a click.
 * See docs/deployment/serverless-leads.md for the activation contract.
 */
export function onRequest(): Response {
  return new Response(
    JSON.stringify({
      error: 'Captación no habilitada. No se han guardado datos.',
    }),
    {
      status: 503,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    },
  );
}
