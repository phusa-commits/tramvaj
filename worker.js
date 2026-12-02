// Cloudflare Worker: drží Golemio klíč a předává dotazy na departureboards.
// Nastav Secret GOLEMIO_KEY a upravuj ALLOWED_ORIGIN.
const ALLOWED_ORIGIN = "https://phusa-commits.github.io";

export default {
  async fetch(req, env) {
    const { search } = new URL(req.url);
    const r = await fetch(
      "https://api.golemio.cz/v2/pid/departureboards" + search,
      {
        headers: { "X-Access-Token": env.GOLEMIO_KEY },
        cf: { cacheTtl: 20, cacheEverything: true },
      }
    );
    return new Response(r.body, {
      status: r.status,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
      },
    });
  },
};
