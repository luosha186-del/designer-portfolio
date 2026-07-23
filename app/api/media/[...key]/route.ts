import { env } from "cloudflare:workers";

type Runtime = { MEDIA: R2Bucket };

export async function GET(_request: Request, context: { params: Promise<{ key: string[] | string }> }) {
  const { key } = await context.params;
  const path = Array.isArray(key) ? key.join("/") : key;
  const object = await (env as unknown as Runtime).MEDIA.get(path);
  if (!object) return new Response("Not found", { status: 404 });
  const headers = new Headers();
  object.writeHttpMetadata(headers);
  headers.set("etag", object.httpEtag);
  headers.set("cache-control", "public, max-age=31536000, immutable");
  return new Response(object.body, { headers });
}
