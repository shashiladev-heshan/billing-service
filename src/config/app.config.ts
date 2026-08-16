import { registerAs } from '@nestjs/config';

/**
 * The only place in the application permitted to read `process.env`.
 * The factory runs once, at module init, so a missing or malformed variable
 * crashes the process on startup rather than on the first request that
 * happens to touch that branch.
 */
export interface AppConfig {
  port: number;
  databaseUrl: string;
  checkoutTimeoutMs: number;
}

function requiredString(name: string): string {
  const value = process.env[name];
  if (value === undefined || value.trim() === '') {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function positiveInt(name: string, fallback: number): number {
  const raw = process.env[name];
  if (raw === undefined || raw.trim() === '') {
    return fallback;
  }
  const parsed = Number(raw);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    throw new Error(
      `Environment variable ${name} must be a positive integer, received "${raw}"`,
    );
  }
  return parsed;
}

export const appConfig = registerAs('app', (): AppConfig => ({
  port: positiveInt('PORT', 3000),
  databaseUrl: requiredString('DATABASE_URL'),
  checkoutTimeoutMs: positiveInt('CHECKOUT_TIMEOUT', 5000),
}));
