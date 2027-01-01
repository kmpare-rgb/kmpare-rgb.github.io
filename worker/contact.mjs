const origins = new Set(['https://kalenpare.com', 'https://www.kalenpare.com']);

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin');
    if (!origins.has(origin)) return new Response(null, { status: 403 });
    const result = status => Response.json({ ok: status === 200 }, {
      status, headers: { 'Access-Control-Allow-Origin': origin, 'Vary': 'Origin', 'Cache-Control': 'no-store' }
    });

    if (new URL(request.url).pathname !== '/submit') return result(404);
    if (request.method !== 'POST') return result(405);
    if (request.headers.get('Content-Type')?.split(';')[0] !== 'application/x-www-form-urlencoded') return result(415);
    const size = Number(request.headers.get('Content-Length'));
    if (!size || size > 65536) return result(413);

    const body = new URLSearchParams(await request.text());
    const name = body.get('name')?.trim();
    const email = body.get('email')?.trim();
    const message = body.get('message')?.trim();
    const token = body.get('cf-turnstile-response');
    if (!name || name.length > 100 || /[\r\n]/.test(name) ||
        !email || email.length > 254 || !/^[^\s@,;<>]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(email) ||
        !message || message.length > 5000 || !token || token.length > 2048) return result(400);

    if (!env.TURNSTILE_SECRET) return result(503);
    try {
      const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: token })
      });
      if (!response.ok) return result(502);
      const check = await response.json();
      if (!check.success || check.hostname !== new URL(origin).hostname || check.action !== 'contact') return result(403);

      const sent = await env.EMAIL.send({
        from: 'portfolio@kalenpare.com',
        to: 'contact@kalenpare.com',
        replyTo: email,
        subject: 'New portfolio inquiry',
        text: name + ' <' + email + '>\n\n' + message
      });
      return result(sent.messageId ? 200 : 502);
    } catch {
      return result(502);
    }
  }
};
