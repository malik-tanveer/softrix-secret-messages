// Client-safe rules shared by the create form, the server and tests.
export const EXPIRY_OPTIONS = [
  { value: "never", label: "Never", ms: null },
  { value: "1h", label: "1 hour", ms: 60 * 60 * 1000 },
  { value: "24h", label: "24 hours", ms: 24 * 60 * 60 * 1000 },
  { value: "7d", label: "7 days", ms: 7 * 24 * 60 * 60 * 1000 },
  { value: "30d", label: "30 days", ms: 30 * 24 * 60 * 60 * 1000 },
] as const;

export type ExpiryValue = (typeof EXPIRY_OPTIONS)[number]["value"];
export const EXPIRY_VALUES = EXPIRY_OPTIONS.map((o) => o.value) as [ExpiryValue, ...ExpiryValue[]];

// 0 means unlimited attempts.
export const ATTEMPT_OPTIONS = [
  { value: 0, label: "Unlimited" },
  { value: 3, label: "3 attempts" },
  { value: 5, label: "5 attempts" },
  { value: 10, label: "10 attempts" },
] as const;
export type AttemptValue = (typeof ATTEMPT_OPTIONS)[number]["value"];

export const MAX_TEXT_LENGTH = 5000;
export const MAX_HINT_LENGTH = 100;
export const MIN_PASSWORD_LENGTH = 6;
export const MAX_PASSWORD_LENGTH = 128;
export const MAX_AUDIO_BYTES = 10 * 1024 * 1024;
export const MAX_RECORDING_SECONDS = 300;

// Per-visitor limits, counted per hour.
export const RATE_LIMITS = {
  create: { limit: 10, windowSeconds: 3600 },
  unlock: { limit: 20, windowSeconds: 3600 },
} as const;

export function computeExpiresAt(expiresIn: ExpiryValue, now: Date = new Date()): Date | null {
  const opt = EXPIRY_OPTIONS.find((o) => o.value === expiresIn);
  if (!opt || opt.ms === null) return null;
  return new Date(now.getTime() + opt.ms);
}

export function isExpired(expiresAt: string | Date | null, now: Date = new Date()): boolean {
  if (!expiresAt) return false;
  return new Date(expiresAt).getTime() <= now.getTime();
}

/** null = unlimited */
export function attemptsRemaining(maxAttempts: number | null, used: number): number | null {
  if (!maxAttempts) return null;
  return Math.max(0, maxAttempts - used);
}

export type Strength = { score: 0 | 1 | 2 | 3 | 4; label: string };

export function passwordStrength(pw: string): Strength {
  if (!pw) return { score: 0, label: "Enter a password" };
  let points = 0;
  if (pw.length >= 8) points++;
  if (pw.length >= 12) points++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) points++;
  if (/\d/.test(pw)) points++;
  if (/[^A-Za-z0-9]/.test(pw)) points++;
  if (pw.length < MIN_PASSWORD_LENGTH) return { score: 1, label: "Too short" };
  const score = Math.min(4, Math.max(1, points - 1)) as Strength["score"];
  const labels = ["", "Weak", "Fair", "Good", "Strong"] as const;
  return { score, label: labels[score] };
}
