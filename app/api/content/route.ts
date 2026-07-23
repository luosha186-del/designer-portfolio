import { env } from "cloudflare:workers";
import { defaultContent, type SiteContent } from "../../content";
import { isAdmin } from "../../admin-auth";

type Runtime = { DB: D1Database };
const db = () => (env as unknown as Runtime).DB;

async function ensureTable() {
  await db().prepare(`CREATE TABLE IF NOT EXISTS site_content (
    id TEXT PRIMARY KEY,
    payload TEXT NOT NULL,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`).run();
}

export async function GET() {
  await ensureTable();
  const row = await db().prepare("SELECT payload FROM site_content WHERE id = ?").bind("main").first<{ payload: string }>();
  return Response.json(row ? JSON.parse(row.payload) : defaultContent);
}

export async function PUT(request: Request) {
  if (!await isAdmin(request)) return Response.json({ error: "请先登录" }, { status: 401 });
  const content = await request.json() as SiteContent;
  if (!content.heroTitle || !content.aboutLead || !Array.isArray(content.projects)) {
    return Response.json({ error: "内容格式不完整" }, { status: 400 });
  }
  await ensureTable();
  await db().prepare(`INSERT INTO site_content (id, payload, updated_at) VALUES (?, ?, CURRENT_TIMESTAMP)
    ON CONFLICT(id) DO UPDATE SET payload = excluded.payload, updated_at = CURRENT_TIMESTAMP`)
    .bind("main", JSON.stringify(content)).run();
  return Response.json({ ok: true });
}
