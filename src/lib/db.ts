// eval 绕过打包器对 wasm 的静态解析，运行时由 Node 直接加载（sql.js 已在 serverExternalPackages）
const nodeRequire: NodeRequire = eval("require");
const initSqlJs = nodeRequire("sql.js/dist/sql-wasm.js") as typeof import("sql.js").default;
import type { Database as SqlJsDatabase } from "sql.js";
import fs from "node:fs";
import path from "node:path";

// 默认存本地 ./data；部署环境包目录只读，通过 DB_PATH 指向可写目录
const dbPath = process.env.DB_PATH || path.join(process.cwd(), "data", "app.db");
fs.mkdirSync(path.dirname(dbPath), { recursive: true });

let db: SqlJsDatabase | null = null;
let saveTimer: ReturnType<typeof setTimeout> | null = null;

function persist() {
  if (!db) return;
  // 合并高频写入，300ms 后落盘
  if (saveTimer) return;
  saveTimer = setTimeout(() => {
    saveTimer = null;
    if (db) fs.writeFileSync(dbPath, Buffer.from(db.export()));
  }, 300);
}

async function getDb(): Promise<SqlJsDatabase> {
  if (db) return db;
  const SQL = await initSqlJs({
    wasmBinary: new Uint8Array(fs.readFileSync(nodeRequire.resolve("sql.js/dist/sql-wasm.wasm")))
      .buffer,
  });
  db = fs.existsSync(dbPath)
    ? new SQL.Database(new Uint8Array(fs.readFileSync(dbPath)))
    : new SQL.Database();

  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      login TEXT PRIMARY KEY,
      name TEXT,
      avatar_url TEXT,
      github_url TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      reward_amount REAL NOT NULL,
      reward_currency TEXT NOT NULL DEFAULT 'CNY',
      deadline TEXT,
      status TEXT NOT NULL DEFAULT 'open',
      author_login TEXT NOT NULL,
      accepted_login TEXT,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS applications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      task_id INTEGER NOT NULL REFERENCES tasks(id),
      applicant_login TEXT NOT NULL,
      message TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'pending',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      UNIQUE(task_id, applicant_login)
    );

    CREATE TABLE IF NOT EXISTS sms_codes (
      phone TEXT PRIMARY KEY,
      code TEXT NOT NULL,
      expires_at INTEGER NOT NULL,
      sent_at INTEGER NOT NULL,
      attempts INTEGER NOT NULL DEFAULT 0
    );
  `);
  try {
    db.run("ALTER TABLE sms_codes ADD COLUMN attempts INTEGER NOT NULL DEFAULT 0");
  } catch {
    /* 列已存在 */
  }
  persist();
  return db;
}

function rows(stmt: ReturnType<SqlJsDatabase["prepare"]>): Record<string, unknown>[] {
  const out: Record<string, unknown>[] = [];
  while (stmt.step()) out.push(stmt.getAsObject());
  stmt.free();
  return out;
}

export async function dbAll<T = Record<string, unknown>>(
  sql: string,
  params: (string | number | null)[] = []
): Promise<T[]> {
  const d = await getDb();
  const stmt = d.prepare(sql);
  stmt.bind(params);
  return rows(stmt) as T[];
}

export async function dbGet<T = Record<string, unknown>>(
  sql: string,
  params: (string | number | null)[] = []
): Promise<T | undefined> {
  return (await dbAll<T>(sql, params))[0];
}

export async function dbRun(
  sql: string,
  params: (string | number | null)[] = []
): Promise<{ lastInsertRowid: number }> {
  const d = await getDb();
  d.run(sql, params);
  persist();
  const r = d.exec("SELECT last_insert_rowid()")[0]?.values[0]?.[0];
  return { lastInsertRowid: Number(r ?? 0) };
}
