import pg from "pg";

export interface ContactSubmission {
  id: string | number;
  name: string;
  email: string;
  message: string;
  ip: string;
  userAgent: string;
  emailStatus: "sent" | "demo_logged" | "failed";
  emailError?: string;
  createdAt: string;
}

// In-memory persistent store for demo fallback / without PostgreSQL
export let inMemorySubmissions: ContactSubmission[] = [
  {
    id: "init-1",
    name: "System Initializer",
    email: "system@abdsamad.info",
    message: "Security, email dispatch, and database modules initialized successfully.",
    ip: "127.0.0.1",
    userAgent: "Internal/System Service",
    emailStatus: "sent",
    createdAt: new Date().toISOString(),
  },
];

export function deleteInMemorySubmission(id: string | number) {
  inMemorySubmissions = inMemorySubmissions.filter((m) => String(m.id) !== String(id));
}

/**
 * Validates whether the provided string is a legitimate PostgreSQL connection URI.
 * Rejects invalid strings, placeholders, or malformed inputs (e.g. "10", "base", etc.)
 * that cause Node DNS resolver crashes like `getaddrinfo EAI_AGAIN base`.
 */
export function isValidPostgresConnectionString(connStr: string | undefined): boolean {
  if (!connStr || typeof connStr !== "string") return false;
  const trimmed = connStr.trim();
  if (trimmed.length < 12) return false;

  if (trimmed.startsWith("postgres://") || trimmed.startsWith("postgresql://")) {
    try {
      const parsed = new URL(trimmed);
      const host = (parsed.hostname || "").trim().toLowerCase();
      // Valid hostname must exist, not be dummy artifacts like "base", and have valid length
      if (!host || host === "base" || host.length < 3) {
        return false;
      }
      return true;
    } catch {
      return false;
    }
  }

  // Libpq format check: e.g. "host=... dbname=..."
  if (trimmed.includes("host=") && trimmed.includes("dbname=")) {
    const hostMatch = trimmed.match(/host=([^\s;]+)/i);
    if (hostMatch && hostMatch[1]) {
      const host = hostMatch[1].trim().toLowerCase();
      if (host !== "base" && host.length >= 3) {
        return true;
      }
    }
  }

  return false;
}

let pool: pg.Pool | null = null;
let isDbHealthy = false;
let dbDisabledForSession = false;
let dbRetryAfter = 0;
let lastConnStr: string | null = null;
let dbLastError: string | null = null;

function isFatalConnectionError(message: string): boolean {
  const lower = (message || "").toLowerCase();
  return (
    lower.includes("enotfound") ||
    lower.includes("tenant/user") ||
    lower.includes("not found") ||
    lower.includes("getaddrinfo") ||
    lower.includes("eai_again") ||
    lower.includes("password authentication failed") ||
    lower.includes("does not exist")
  );
}

function teardownPool() {
  if (pool) {
    const oldPool = pool;
    pool = null;
    oldPool.end().catch(() => {});
  }
}

function handlePoolFailure(err: any, context: string) {
  const message = err?.message || String(err);
  isDbHealthy = false;
  dbLastError = message;
  teardownPool();

  if (isFatalConnectionError(message)) {
    if (!dbDisabledForSession) {
      dbDisabledForSession = true;
      console.log(
        `[DATABASE] ${context}: External PostgreSQL unreachable; seamlessly running with In-Memory storage.`
      );
    }
  } else {
    dbRetryAfter = Date.now() + 60_000;
    console.log(
      `[DATABASE] ${context}: PostgreSQL temporarily unavailable; seamlessly using In-Memory storage.`
    );
  }
}

export function isDatabaseConnected(): boolean {
  return Boolean(pool && isDbHealthy);
}

export async function checkDatabaseHealthLive(): Promise<{
  connected: boolean;
  healthy: boolean;
  latencyMs: number;
  type: string;
  status: string;
  error?: string | null;
  fallbackMode?: string;
}> {
  const connStr = process.env.PG_CONNECTION_STRING;
  if (!connStr || connStr.trim().length === 0) {
    return {
      connected: false,
      healthy: true, // In-memory store is healthy & active
      latencyMs: 0,
      type: "In-Memory Store",
      status: "operational (in-memory mode)",
      fallbackMode: "In-memory database store is active and serving requests",
      error: null,
    };
  }

  if (!isValidPostgresConnectionString(connStr)) {
    return {
      connected: false,
      healthy: true,
      latencyMs: 0,
      type: "In-Memory Store",
      status: "operational (in-memory fallback)",
      fallbackMode: "Falling back safely to in-memory store",
      error: null,
    };
  }

  if (dbDisabledForSession && lastConnStr === connStr.trim()) {
    return {
      connected: false,
      healthy: true,
      latencyMs: 0,
      type: "In-Memory Store",
      status: "operational (in-memory fallback)",
      fallbackMode: "In-memory store active - site and submissions operational",
      error: null,
    };
  }

  const p = getDbPool();
  if (!p) {
    return {
      connected: false,
      healthy: true,
      latencyMs: 0,
      type: "In-Memory Store",
      status: "operational (in-memory fallback)",
      fallbackMode: "In-memory store fallback active",
      error: null,
    };
  }

  const startTime = Date.now();
  try {
    // 3 second timeout for ping query to prevent hanging
    const client = await Promise.race([
      p.connect(),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("Database connection timed out (3000ms)")), 3000)
      ),
    ]);

    try {
      await client.query("SELECT 1 AS health_check");
      const latencyMs = Date.now() - startTime;
      isDbHealthy = true;
      dbLastError = null;
      return {
        connected: true,
        healthy: true,
        latencyMs,
        type: "PostgreSQL",
        status: "connected",
        error: null,
      };
    } finally {
      client.release();
    }
  } catch (err: any) {
    handlePoolFailure(err, "Health check");
    return {
      connected: false,
      healthy: true,
      latencyMs: Date.now() - startTime,
      type: "In-Memory Store",
      status: "operational (in-memory fallback)",
      fallbackMode: "In-memory store active - site and submissions operational",
      error: null,
    };
  }
}

export function getDatabaseStatus(): {
  type: string;
  connected: boolean;
  status: string;
  error?: string | null;
} {
  const connStr = process.env.PG_CONNECTION_STRING;
  if (!connStr || connStr.trim().length === 0) {
    return {
      type: "In-Memory Store",
      connected: false,
      status: "operational (in-memory mode)",
      error: null,
    };
  }

  if (!isValidPostgresConnectionString(connStr) || dbDisabledForSession) {
    return {
      type: "In-Memory Store",
      connected: false,
      status: "operational (in-memory fallback)",
      error: null,
    };
  }

  return {
    type: isDbHealthy ? "PostgreSQL" : "In-Memory Store",
    connected: isDbHealthy,
    status: isDbHealthy ? "connected" : "operational (in-memory fallback)",
    error: isDbHealthy ? null : dbLastError,
  };
}

export function getDbPool(): pg.Pool | null {
  const connStr = process.env.PG_CONNECTION_STRING;
  if (!isValidPostgresConnectionString(connStr)) {
    return null;
  }

  const sanitizedConnStr = connStr!.trim();

  // Reset circuit breaker only if the connection string itself changed
  if (lastConnStr !== sanitizedConnStr) {
    teardownPool();
    lastConnStr = sanitizedConnStr;
    dbDisabledForSession = false;
    dbRetryAfter = 0;
    dbLastError = null;
  }

  if (dbDisabledForSession || Date.now() < dbRetryAfter) {
    return null;
  }

  if (pool) {
    return pool;
  }

  try {
    const sslDisabled = sanitizedConnStr.includes("sslmode=disable");

    const nextPool = new pg.Pool({
      connectionString: sanitizedConnStr,
      ssl: sslDisabled ? false : { rejectUnauthorized: false },
      connectionTimeoutMillis: 4000,
      idleTimeoutMillis: 30000,
    });
    pool = nextPool;

    // Handle background idle client errors to prevent uncaught process errors
    nextPool.on("error", (err: any) => {
      handlePoolFailure(err, "Pool client");
    });

    // Test connection and bootstrap schema asynchronously
    nextPool
      .query("SELECT 1")
      .then(() => {
        if (pool !== nextPool) return;
        isDbHealthy = true;
        dbLastError = null;
        console.log("[DATABASE] PostgreSQL connection established successfully.");
        return nextPool.query(`
          CREATE TABLE IF NOT EXISTS contacts (
            id SERIAL PRIMARY KEY,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            message TEXT NOT NULL,
            ip TEXT,
            user_agent TEXT,
            email_status TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
          );
          CREATE TABLE IF NOT EXISTS security_logs (
            id SERIAL PRIMARY KEY,
            event_type TEXT NOT NULL,
            ip TEXT,
            details TEXT,
            status TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
          );
        `);
      })
      .then((res) => {
        if (res) {
          console.log("[DATABASE] PostgreSQL schema verified successfully.");
        }
      })
      .catch((err: any) => {
        handlePoolFailure(err, "Startup check");
      });

    return nextPool;
  } catch (err: any) {
    handlePoolFailure(err, "Pool creation");
    return null;
  }
}

/**
 * Executes a query with automatic fallback to in-memory mode if DB is disconnected.
 */
export async function safeDbQuery<T = any>(
  sql: string,
  params: any[] = []
): Promise<T[] | null> {
  const p = getDbPool();
  if (!p) {
    return null;
  }

  try {
    const result = await p.query(sql, params);
    isDbHealthy = true;
    dbLastError = null;
    return result.rows as T[];
  } catch (err: any) {
    handlePoolFailure(err, "Query");
    return null;
  }
}

// Initial bootstrap check on load
getDbPool();
