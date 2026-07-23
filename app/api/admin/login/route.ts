import { createSession, passwordMatches, sessionCookie } from "../../../admin-auth";

export async function POST(request: Request) {
  const { password = "" } = await request.json() as { password?: string };
  if (!passwordMatches(password)) return Response.json({ error: "密码错误" }, { status: 401 });
  const response = Response.json({ ok: true });
  response.headers.set("Set-Cookie", sessionCookie(await createSession()));
  return response;
}
