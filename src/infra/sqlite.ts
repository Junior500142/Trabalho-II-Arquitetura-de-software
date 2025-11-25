// @ts-ignore
import initSqlJs from "sql.js";
import { readFileSync, writeFileSync, existsSync } from "fs";

const DB_FILE = "database.db";

let SQL: any = null;

export async function createDB() {
  if (!SQL) {
    SQL = await initSqlJs();
  }

  let db;

  if (existsSync(DB_FILE)) {
    const data = readFileSync(DB_FILE);
    db = new SQL.Database(data);
  } else {
    db = new SQL.Database();
    db.run(`
      CREATE TABLE IF NOT EXISTS appointments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        start_datetime TEXT NOT NULL,
        end_datetime TEXT NOT NULL,
        description TEXT NOT NULL
      );
    `);

    persistDB(db);
  }

  return db;
}

export function persistDB(db: any) {
  const data = db.export();
  writeFileSync(DB_FILE, Buffer.from(data));
}
