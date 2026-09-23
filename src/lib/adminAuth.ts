import crypto from "crypto";

export const ADMIN_SESSION_COOKIE = "admin_session";
const SESSION_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours

function getSecret(): string {
  const secret = process.env.ADMIN_PASSWORD;
  if (!secret) {
    throw new Error("ADMIN_PASSWORD is not configured on the server");
  }
  return secret;
}

function sign(payload: string, secret: string): string {
  return crypto.createHmac("sha256", secret).update(payload).digest("hex");
}

export function isAdminAuthConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD);
}

export function verifyAdminPassword(candidate: string): boolean {
  const secret = getSecret();
  const candidateBuf = Buffer.from(candidate ?? "", "utf8");
  const secretBuf = Buffer.from(secret, "utf8");
  if (candidateBuf.length !== secretBuf.length) {
    // Still run a comparison so failures take constant time regardless of length.
    crypto.timingSafeEqual(secretBuf, secretBuf);
    return false;
  }
  return crypto.timingSafeEqual(candidateBuf, secretBuf);
}

export function createAdminSessionToken(): string {
  const secret = getSecret();
  const expires = Date.now() + SESSION_TTL_MS;
  const payload = `admin:${expires}`;
  return `${payload}.${sign(payload, secret)}`;
}

export function verifyAdminSessionToken(token: string | undefined | null): boolean {
  if (!token) return false;
  const secret = process.env.ADMIN_PASSWORD;
  if (!secret) return false;

  const separatorIndex = token.lastIndexOf(".");
  if (separatorIndex === -1) return false;

  const payload = token.slice(0, separatorIndex);
  const signature = token.slice(separatorIndex + 1);
  const expected = sign(payload, secret);

  const sigBuf = Buffer.from(signature, "utf8");
  const expectedBuf = Buffer.from(expected, "utf8");
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return false;
  }

  const expiresStr = payload.split(":")[1];
  const expires = Number(expiresStr);
  return Number.isFinite(expires) && Date.now() < expires;
}
