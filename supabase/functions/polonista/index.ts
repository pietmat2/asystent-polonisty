// Serwer pośredni Asystenta polonisty.
// Trzyma klucz API Anthropic po stronie serwera, żeby użytkownicy aplikacji
// nie potrzebowali własnego klucza. Dostęp tylko z kodem dostępu.
// Niczego nie zapisuje: zdjęcie i odpowiedź przechodzą tylko w pamięci.
//
// Sekrety (Supabase → Edge Functions → Secrets):
//   ANTHROPIC_API_KEY  klucz z console.anthropic.com (z ustawionym limitem wydatków)
//   ACCESS_CODE        kod, który wpisują użytkownicy w aplikacji

const ALLOWED_ORIGINS = ["https://pietmat2.github.io"];
const ALLOWED_MODELS = ["claude-opus-5-5", "claude-sonnet-5-5"];
const MAX_TOKENS = 16000;
const MAX_BODY_BYTES = 30 * 1024 * 1024;

function cors(origin: string | null): Record<string, string> {
  const ok = origin && (ALLOWED_ORIGINS.includes(origin) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin));
  return {
    "Access-Control-Allow-Origin": ok ? origin! : ALLOWED_ORIGINS[0],
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "content-type, x-access-code",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  };
}

function json(status: number, body: unknown, headers: Record<string, string>) {
  return new Response(JSON.stringify(body), { status, headers: { ...headers, "content-type": "application/json" } });
}

function sameText(a: string, b: string): boolean {
  const ea = new TextEncoder().encode(a), eb = new TextEncoder().encode(b);
  let diff = ea.length ^ eb.length;
  for (let i = 0; i < Math.max(ea.length, eb.length); i++) diff |= (ea[i] ?? 0) ^ (eb[i] ?? 0);
  return diff === 0;
}

Deno.serve(async (req: Request) => {
  const h = cors(req.headers.get("origin"));
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: h });
  if (req.method !== "POST") return json(405, { error: { message: "Tylko POST." } }, h);

  const key = Deno.env.get("ANTHROPIC_API_KEY");
  const code = Deno.env.get("ACCESS_CODE");
  if (!key || !code) return json(500, { error: { message: "Serwer nie jest jeszcze skonfigurowany (brak sekretów)." } }, h);

  if (!sameText((req.headers.get("x-access-code") || "").trim(), code)) {
    await new Promise((r) => setTimeout(r, 1000)); // spowalnia zgadywanie kodu
    return json(403, { error: { message: "Nieprawidłowy kod dostępu." } }, h);
  }

  const len = Number(req.headers.get("content-length") || 0);
  if (len > MAX_BODY_BYTES) return json(413, { error: { message: "Za duże zdjęcia. Wyślij mniej stron naraz." } }, h);

  let body: { model?: string; max_tokens?: number; messages?: unknown };
  try { body = await req.json(); } catch { return json(400, { error: { message: "Zły format zapytania." } }, h); }
  if (!ALLOWED_MODELS.includes(body.model || "") || !Array.isArray(body.messages)) {
    return json(400, { error: { message: "Niedozwolony model albo brak treści." } }, h);
  }

  const upstream = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({ model: body.model, max_tokens: Math.min(Number(body.max_tokens) || MAX_TOKENS, MAX_TOKENS), messages: body.messages }),
  });
  return new Response(upstream.body, { status: upstream.status, headers: { ...h, "content-type": "application/json" } });
});
