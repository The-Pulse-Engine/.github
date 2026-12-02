// Relays GitHub org webhook events to Discord #commits, but only for public repos.
// Secrets (Worker settings): GITHUB_SECRET = org webhook secret, DISCORD_URL = Discord webhook URL ending in /github.
export default {
  async fetch(req, env) {
    if (req.method !== "POST") return new Response("ok");
    const body = await req.arrayBuffer();

    const sig = req.headers.get("X-Hub-Signature-256") || "";
    const hex = sig.startsWith("sha256=") ? sig.slice(7) : "";
    if (!/^[0-9a-f]{64}$/.test(hex)) return new Response("bad signature", { status: 401 });
    const key = await crypto.subtle.importKey(
      "raw", new TextEncoder().encode(env.GITHUB_SECRET),
      { name: "HMAC", hash: "SHA-256" }, false, ["verify"]);
    const mac = new Uint8Array(hex.match(/../g).map((h) => parseInt(h, 16)));
    if (!(await crypto.subtle.verify("HMAC", key, mac, body))) {
      return new Response("bad signature", { status: 401 });
    }

    const event = req.headers.get("X-GitHub-Event") || "";
    if (event === "ping") return new Response("pong");
    const payload = JSON.parse(new TextDecoder().decode(body));
    // Missing repository or private repo: never forward to the public channel.
    if (payload.repository?.private !== false) return new Response("skipped: not a public repo");

    const r = await fetch(env.DISCORD_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-GitHub-Event": event },
      body,
    });
    return new Response(await r.text(), { status: r.status });
  },
};
