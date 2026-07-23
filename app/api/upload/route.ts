import { env } from "cloudflare:workers";
import { isAdmin } from "../../admin-auth";

type Runtime = { MEDIA: R2Bucket };

export async function POST(request: Request) {
  if (!await isAdmin(request)) return Response.json({ error: "请先登录" }, { status: 401 });
  const form = await request.formData();
  const file = form.get("file");
  if (!(file instanceof File) || !file.type.startsWith("image/")) {
    return Response.json({ error: "请选择图片文件" }, { status: 400 });
  }
  if (file.size > 12 * 1024 * 1024) return Response.json({ error: "单张图片不能超过 12MB" }, { status: 400 });
  const ext = file.name.split(".").pop()?.replace(/[^a-zA-Z0-9]/g, "") || "jpg";
  const key = `portfolio/${Date.now()}-${crypto.randomUUID()}.${ext}`;
  await (env as unknown as Runtime).MEDIA.put(key, await file.arrayBuffer(), { httpMetadata: { contentType: file.type } });
  return Response.json({ url: `/api/media/${key}` });
}
