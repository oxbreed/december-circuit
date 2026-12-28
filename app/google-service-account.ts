/**
 * Parse a Google service-account JSON blob from Vercel env.
 * Never logs the key material. Returns null when unset or unreadable.
 */

export type GoogleServiceAccount = {
  clientEmail: string;
  privateKey: string;
  projectId: string | null;
};

const ENV_NAMES = [
  "GOOGLE_SERVICE_ACCOUNT_JSON",
  "GOOGLE_SERVICE_ACCOUNT",
  "GOOGLE_APPLICATION_CREDENTIALS_JSON",
] as const;

export const GOOGLE_SERVICE_ACCOUNT_ENV_NAMES = ENV_NAMES;

function present(value: string | undefined) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

export function googleServiceAccountRaw(
  env: Record<string, string | undefined> = process.env,
): string | null {
  for (const name of ENV_NAMES) {
    const value = present(env[name]);
    if (value) return value;
  }
  return null;
}

export function googleServiceAccountConfigured(
  env: Record<string, string | undefined> = process.env,
): boolean {
  return parseGoogleServiceAccount(googleServiceAccountRaw(env)) !== null;
}

export function parseGoogleServiceAccount(
  raw: string | null | undefined,
): GoogleServiceAccount | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;

  let parsed: unknown = trimmed;
  if (trimmed.startsWith("{")) {
    try {
      parsed = JSON.parse(trimmed) as unknown;
    } catch {
      return null;
    }
  } else {
    try {
      parsed = JSON.parse(Buffer.from(trimmed, "base64").toString("utf8")) as unknown;
    } catch {
      return null;
    }
  }

  if (!parsed || typeof parsed !== "object") return null;
  const row = parsed as Record<string, unknown>;
  const clientEmail = typeof row.client_email === "string" ? row.client_email.trim() : "";
  const privateKeyRaw = typeof row.private_key === "string" ? row.private_key : "";
  const privateKey = privateKeyRaw.replace(/\\n/g, "\n").trim();
  if (!clientEmail || !privateKey.includes("BEGIN") || !privateKey.includes("PRIVATE KEY")) {
    return null;
  }
  const projectId = typeof row.project_id === "string" && row.project_id.trim()
    ? row.project_id.trim()
    : null;
  return { clientEmail, privateKey, projectId };
}
