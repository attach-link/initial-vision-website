/**
 * Initial Vision — Cloudflare Worker + D1 API & Static Assets
 * Routes:
 *   POST /api/messages   -> Validate & save consultation/demo booking to D1 (my-website-db)
 *   GET  /api/messages   -> Admin-only list of latest 50 submissions (Bearer ADMIN_API_KEY)
 *   *                    -> Serve static assets via env.ASSETS
 */

const ALLOWED_LANGS = new Set(["en", "zh", "ja", "es"]);
const ALLOWED_INTERESTS = new Set(["cat", "dog", "humanoid", "partner"]);
const TURNSTILE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const MAX_BODY_BYTES = 8192;
const MAX_TURNSTILE_TOKEN_CHARS = 2048;
const LIMITS = {
  name: 120,
  contact: 180,
  note: 1200
};

const encoder = new TextEncoder();
let schemaReady = false;

async function ensureSchema(db) {
  if (schemaReady) return;
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        contact TEXT NOT NULL,
        interest TEXT NOT NULL,
        note TEXT DEFAULT '',
        lang TEXT DEFAULT 'en',
        created_at TEXT DEFAULT (datetime('now'))
      )`
    )
    .run();
  schemaReady = true;
}

function jsonResponse(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...extraHeaders
    }
  });
}

async function constantTimeEqual(a, b) {
  const [hashA, hashB] = await Promise.all([
    crypto.subtle.digest("SHA-256", encoder.encode(a)),
    crypto.subtle.digest("SHA-256", encoder.encode(b))
  ]);
  const bytesA = new Uint8Array(hashA);
  const bytesB = new Uint8Array(hashB);
  let diff = 0;
  for (let i = 0; i < bytesA.length; i++) {
    diff |= bytesA[i] ^ bytesB[i];
  }
  return diff === 0;
}

function readStringField(obj, key, { required = false, defaultValue = "" } = {}) {
  const raw = obj[key];
  if (raw === undefined || raw === null) {
    if (required) return { error: `${key} is required.` };
    return { value: defaultValue };
  }
  if (typeof raw !== "string") {
    return { error: `${key} must be a string.` };
  }
  const value = raw.trim();
  if (required && !value) {
    return { error: `${key} is required.` };
  }
  return { value };
}

function parseBearerToken(request) {
  const auth = request.headers.get("Authorization") || "";
  const match = auth.match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : "";
}

async function verifyTurnstile(secret, token, remoteIp) {
  const form = new URLSearchParams();
  form.set("secret", secret);
  form.set("response", token);
  if (remoteIp) form.set("remoteip", remoteIp);

  const res = await fetch(TURNSTILE_VERIFY_URL, {
    method: "POST",
    body: form
  });
  if (!res.ok) return false;
  const data = await res.json().catch(() => null);
  return Boolean(data && data.success === true);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname.replace(/\/+$/, "") || "/";

    if (pathname === "/api/messages") {
      if (request.method === "OPTIONS") {
        return new Response(null, {
          status: 204,
          headers: { Allow: "GET, POST, OPTIONS" }
        });
      }

      if (!env.DB) {
        return jsonResponse({ ok: false, error: "Database unavailable." }, 500);
      }

      try {
        if (request.method === "POST") {
          const contentType = (request.headers.get("Content-Type") || "").toLowerCase();
          if (!contentType.includes("application/json")) {
            return jsonResponse({ ok: false, error: "Content-Type must be application/json." }, 415);
          }

          const contentLengthHeader = request.headers.get("Content-Length");
          if (contentLengthHeader !== null) {
            const declaredLength = Number(contentLengthHeader);
            if (!Number.isFinite(declaredLength) || declaredLength < 0 || declaredLength > MAX_BODY_BYTES) {
              return jsonResponse({ ok: false, error: "Request body is too large." }, 413);
            }
          }

          const rawBody = await request.text();
          if (encoder.encode(rawBody).byteLength > MAX_BODY_BYTES) {
            return jsonResponse({ ok: false, error: "Request body is too large." }, 413);
          }

          let body;
          try {
            body = JSON.parse(rawBody);
          } catch {
            return jsonResponse({ ok: false, error: "Invalid JSON body." }, 400);
          }

          if (!body || typeof body !== "object" || Array.isArray(body)) {
            return jsonResponse({ ok: false, error: "JSON body must be an object." }, 400);
          }

          // Honeypot anti-spam field: real users leave this empty.
          const honeypotRes = readStringField(body, "website", { defaultValue: "" });
          if (honeypotRes.error) return jsonResponse({ ok: false, error: honeypotRes.error }, 400);
          if (honeypotRes.value.length > 0) {
            return jsonResponse({ ok: true, id: null }, 201);
          }

          // Optional Cloudflare Turnstile verification (active only when secret is configured).
          const turnstileSecret = typeof env.TURNSTILE_SECRET_KEY === "string"
            ? env.TURNSTILE_SECRET_KEY.trim()
            : "";
          if (turnstileSecret) {
            const tokenRes = readStringField(body, "turnstileToken", { required: true });
            if (tokenRes.error || tokenRes.value.length > MAX_TURNSTILE_TOKEN_CHARS) {
              return jsonResponse({ ok: false, error: "Verification failed." }, 403);
            }
            const remoteIp = request.headers.get("CF-Connecting-IP") || "";
            let verified = false;
            try {
              verified = await verifyTurnstile(turnstileSecret, tokenRes.value, remoteIp);
            } catch (verifyErr) {
              console.error("Turnstile verification error:", verifyErr);
              return jsonResponse({ ok: false, error: "Verification service unavailable." }, 503);
            }
            if (!verified) {
              return jsonResponse({ ok: false, error: "Verification failed." }, 403);
            }
          }

          const nameRes = readStringField(body, "name", { required: true });
          if (nameRes.error) return jsonResponse({ ok: false, error: nameRes.error }, 400);
          if (nameRes.value.length > LIMITS.name) {
            return jsonResponse({ ok: false, error: `name must be at most ${LIMITS.name} characters.` }, 400);
          }

          const contactRes = readStringField(body, "contact", { required: true });
          if (contactRes.error) return jsonResponse({ ok: false, error: contactRes.error }, 400);
          if (contactRes.value.length > LIMITS.contact) {
            return jsonResponse({ ok: false, error: `contact must be at most ${LIMITS.contact} characters.` }, 400);
          }

          const interestRes = readStringField(body, "interest", { required: true });
          if (interestRes.error) return jsonResponse({ ok: false, error: interestRes.error }, 400);
          const interest = interestRes.value.toLowerCase();
          if (!ALLOWED_INTERESTS.has(interest)) {
            return jsonResponse({ ok: false, error: "Invalid interest value." }, 400);
          }

          const noteRes = readStringField(body, "note", { defaultValue: "" });
          if (noteRes.error) return jsonResponse({ ok: false, error: noteRes.error }, 400);
          if (noteRes.value.length > LIMITS.note) {
            return jsonResponse({ ok: false, error: `note must be at most ${LIMITS.note} characters.` }, 400);
          }

          const langRes = readStringField(body, "lang", { defaultValue: "en" });
          if (langRes.error) return jsonResponse({ ok: false, error: langRes.error }, 400);
          const langCandidate = langRes.value.toLowerCase();
          const lang = ALLOWED_LANGS.has(langCandidate) ? langCandidate : "en";

          await ensureSchema(env.DB);

          const result = await env.DB.prepare(
            `INSERT INTO messages (name, contact, interest, note, lang)
             VALUES (?, ?, ?, ?, ?)`
          )
            .bind(nameRes.value, contactRes.value, interest, noteRes.value, lang)
            .run();

          return jsonResponse({ ok: true, id: result.meta?.last_row_id ?? null }, 201);
        }

        if (request.method === "GET") {
          const expectedKey = typeof env.ADMIN_API_KEY === "string" ? env.ADMIN_API_KEY.trim() : "";
          if (!expectedKey) {
            return jsonResponse({ ok: false, error: "Endpoint disabled." }, 403);
          }

          const providedKey = parseBearerToken(request);
          if (!providedKey || !(await constantTimeEqual(providedKey, expectedKey))) {
            return jsonResponse(
              { ok: false, error: "Unauthorized." },
              401,
              { "WWW-Authenticate": "Bearer" }
            );
          }

          await ensureSchema(env.DB);

          const { results } = await env.DB.prepare(
            `SELECT id, name, contact, interest, note, lang, created_at
             FROM messages
             ORDER BY id DESC
             LIMIT 50`
          ).all();

          return jsonResponse({ ok: true, messages: results || [] });
        }

        return jsonResponse(
          { ok: false, error: "Method not allowed." },
          405,
          { Allow: "GET, POST, OPTIONS" }
        );
      } catch (err) {
        console.error("API /api/messages error:", err);
        return jsonResponse({ ok: false, error: "Database error." }, 500);
      }
    }

    return env.ASSETS.fetch(request);
  }
};
