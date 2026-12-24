/**
 * Initial Vision — Cloudflare Worker + D1 API & Static Assets
 * Routes:
 *   POST /api/messages   -> Save consultation/demo booking to D1 (my-website-db)
 *   GET  /api/messages   -> List latest 50 submissions
 *   *                    -> Serve static assets via env.ASSETS
 */

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};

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

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...CORS_HEADERS
    }
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/messages") {
      if (request.method === "OPTIONS") {
        return new Response(null, { status: 204, headers: CORS_HEADERS });
      }

      if (!env.DB) {
        return jsonResponse({ ok: false, error: "D1 database binding (DB) is missing." }, 500);
      }

      try {
        await ensureSchema(env.DB);

        if (request.method === "POST") {
          const body = await request.json().catch(() => null);
          if (!body) {
            return jsonResponse({ ok: false, error: "Invalid JSON body." }, 400);
          }

          const name = String(body.name || "").trim().slice(0, 120);
          const contact = String(body.contact || "").trim().slice(0, 180);
          const interest = String(body.interest || "").trim().slice(0, 160);
          const note = String(body.note || "").trim().slice(0, 1200);
          const lang = String(body.lang || "en").trim().slice(0, 12);

          if (!name || !contact) {
            return jsonResponse({ ok: false, error: "Name and contact are required." }, 400);
          }

          const result = await env.DB.prepare(
            `INSERT INTO messages (name, contact, interest, note, lang)
             VALUES (?, ?, ?, ?, ?)`
          )
            .bind(name, contact, interest, note, lang)
            .run();

          return jsonResponse({ ok: true, id: result.meta?.last_row_id ?? null }, 201);
        }

        if (request.method === "GET") {
          const { results } = await env.DB.prepare(
            `SELECT id, name, contact, interest, note, lang, created_at
             FROM messages
             ORDER BY id DESC
             LIMIT 50`
          ).all();

          return jsonResponse({ ok: true, messages: results || [] });
        }

        return jsonResponse({ ok: false, error: "Method not allowed." }, 405);
      } catch (err) {
        return jsonResponse({ ok: false, error: err?.message || "Database error." }, 500);
      }
    }

    return env.ASSETS.fetch(request);
  }
};
