// The shop scan of /de/shopify-umzug as a Vercel function (previews of dev; production runs it in server.mjs on
// Railway). Same module, same SSRF guards and limits (server/umzug-scan.mjs). Streams server-sent events; with
// ?format=json it answers once with all events, which the page uses when a stream does not get through.
import { runScan, SSE_HEADERS } from '../server/umzug-scan.mjs';

const ipOf = (request) => (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || request.headers.get('x-real-ip') || '';

export default {
  async fetch(request) {
    if (request.method !== 'GET') return new Response('Method not allowed', { status: 405, headers: { allow: 'GET' } });
    const url = new URL(request.url);
    const domain = url.searchParams.get('domain');
    const ip = ipOf(request);

    if (url.searchParams.get('format') === 'json') {
      const events = [];
      await runScan(domain, ip, (event, data) => events.push([event, data]), request.signal);
      return Response.json({ events }, { headers: { 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
    }

    const encoder = new TextEncoder();
    const gone = new AbortController();
    const stream = new ReadableStream({
      async start(controller) {
        let open = true;
        const emit = (event, data) => {
          if (open) controller.enqueue(encoder.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`));
        };
        await runScan(domain, ip, emit, AbortSignal.any([gone.signal, request.signal]));
        open = false;
        controller.close();
      },
      cancel() {
        gone.abort();
      },
    });
    return new Response(stream, { headers: SSE_HEADERS });
  },
};
