import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const SECRET = process.env.APP_SECRET ?? "sas-boost-development-secret";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "sasboost2026";
export const ADMIN_COOKIE = "sb_admin";
export const CLIENT_COOKIE = "sb_client";

function sign(value: string): string {
  const mac = createHmac("sha256", SECRET).update(value).digest("hex").slice(0, 32);
  return `${value}.${mac}`;
}

function verify(token: string | undefined): string | null {
  if (!token) return null;
  const idx = token.lastIndexOf(".");
  if (idx < 1) return null;
  const value = token.slice(0, idx);
  const mac = token.slice(idx + 1);
  const expected = createHmac("sha256", SECRET).update(value).digest("hex").slice(0, 32);
  if (mac.length !== expected.length) return null;
  try {
    if (!timingSafeEqual(Buffer.from(mac), Buffer.from(expected))) return null;
  } catch {
    return null;
  }
  return value;
}

export function checkAdminPassword(input: string): boolean {
  return input.trim() === ADMIN_PASSWORD;
}

export async function setAdminCookie() {
  const store = await cookies();
  store.set(ADMIN_COOKIE, sign("admin"), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
}

export async function clearAdminCookie() {
  const store = await cookies();
  store.delete(ADMIN_COOKIE);
}

export async function isAdmin(): Promise<boolean> {
  const store = await cookies();
  return verify(store.get(ADMIN_COOKIE)?.value) === "admin";
}

export async function setClientCookie(clientId: number) {
  const store = await cookies();
  store.set(CLIENT_COOKIE, sign(String(clientId)), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function clearClientCookie() {
  const store = await cookies();
  store.delete(CLIENT_COOKIE);
}

export async function getClientIdFromCookie(): Promise<number | null> {
  const store = await cookies();
  const value = verify(store.get(CLIENT_COOKIE)?.value);
  if (!value) return null;
  const id = Number.parseInt(value, 10);
  return Number.isFinite(id) ? id : null;
}
