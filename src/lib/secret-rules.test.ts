import { describe, expect, it } from "vitest";
import {
  RATE_LIMITS,
  attemptsRemaining,
  computeExpiresAt,
  isExpired,
  passwordStrength,
} from "./secret-rules";

const now = new Date("2026-01-01T00:00:00.000Z");

describe("expiration", () => {
  it("never expires when set to Never", () => {
    expect(computeExpiresAt("never", now)).toBeNull();
    expect(isExpired(null, now)).toBe(false);
  });
  it("1 hour expires one hour later", () => {
    expect(computeExpiresAt("1h", now)?.toISOString()).toBe("2026-01-01T01:00:00.000Z");
  });
  it("24 hours / 7 days / 30 days", () => {
    expect(computeExpiresAt("24h", now)?.toISOString()).toBe("2026-01-02T00:00:00.000Z");
    expect(computeExpiresAt("7d", now)?.toISOString()).toBe("2026-01-08T00:00:00.000Z");
    expect(computeExpiresAt("30d", now)?.toISOString()).toBe("2026-01-31T00:00:00.000Z");
  });
  it("is expired once the time passes", () => {
    expect(isExpired("2025-12-31T23:59:59.000Z", now)).toBe(true);
    expect(isExpired("2026-01-01T00:00:01.000Z", now)).toBe(false);
  });
});

describe("attempts", () => {
  it("unlimited returns null", () => {
    expect(attemptsRemaining(null, 50)).toBeNull();
  });
  it("3 attempts leaves 0 after 3 wrong tries", () => {
    expect(attemptsRemaining(3, 1)).toBe(2);
    expect(attemptsRemaining(3, 3)).toBe(0);
    expect(attemptsRemaining(3, 7)).toBe(0);
  });
});

describe("visitor limits", () => {
  it("allows 10 new secrets and 20 unlock tries per hour", () => {
    expect(RATE_LIMITS.create).toEqual({ limit: 10, windowSeconds: 3600 });
    expect(RATE_LIMITS.unlock).toEqual({ limit: 20, windowSeconds: 3600 });
  });
});

describe("password strength", () => {
  it("rates short passwords as too short and complex ones as strong", () => {
    expect(passwordStrength("abc").label).toBe("Too short");
    expect(passwordStrength("Tr0ub4dor&3xyz").score).toBe(4);
  });
});
