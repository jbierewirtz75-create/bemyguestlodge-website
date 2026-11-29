// Spam URLs injected into the old (hacked) WordPress site: /product/<id>, /category/<name>, /?product/<id>.
// Answer "410 Gone" so Google drops them quickly. Only runs for the routes listed in public/_routes.json.
export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  const spam = /^\/(product|category)(\/|$)/i.test(url.pathname) || (url.pathname === "/" && /^\?product/i.test(url.search));
  if (spam) {
    return new Response("410 Gone – this page no longer exists. https://www.bemyguestlodge.co.za/", {
      status: 410,
      headers: { "content-type": "text/plain; charset=utf-8", "x-robots-tag": "noindex" },
    });
  }
  return next();
}
