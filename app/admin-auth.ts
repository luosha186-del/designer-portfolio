import { env } from "cloudflare:workers";

const encoder = new TextEncoder();
const COOKIE = "linmo_admin";

function runtimeEnv() {
  return env as unknown as { ADMIN_PASSWORD?: string; SESSION_SECRET?: string };
}

function bytesToHex(bytes: ArrayBuffer) {
  return [...new Uint8Array(bytes)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function signature(value: string) {
  const secret = runtimeEnv().SESSION_SECRET || runtimeEnv().ADMIN_PASSWORD || "";
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return bytesToHex(await crypto.subtle.sign("HMAC", key, encoder.encode(value)));
}

export async function createSession() {
  const expires = Date.now() + 1000 * 60 * 60 * 12;
  const value = String(expires);
  return `${value}.${await signature(value)}`;
}

export async function isAdmin(request: Request) {
  const cookie = request.headers.get("cookie") || "";
  const token = cookie.split(";").map((part) => part.trim()).find((part) => part.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1);
  if (!token) return false;
  const [expires, supplied] = token.split(".");
  if (!expires || !supplied || Number(expires) < Date.now()) return false;
  return supplied === await signature(expires);
}

export function sessionCookie(value: string) {
  return `${COOKIE}=${value}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=43200`;
}

export function clearSessionCookie() {
  return `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`;
}

export function passwordMatches(candidate: string) {
  const configured = runtimeEnv().ADMIN_PASSWORD;
  return Boolean(configured && candidate === configured);
}
