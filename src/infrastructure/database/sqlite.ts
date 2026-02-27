import Database from "better-sqlite3";

export const db = new Database("library.db");

db.exec(`
CREATE TABLE IF NOT EXISTS members (
  id TEXT PRIMARY KEY,
  name TEXT,
  email TEXT UNIQUE,
  password TEXT,
  role TEXT NOT NULL DEFAULT 'MEMBER'
);

CREATE TABLE IF NOT EXISTS books (
  id TEXT PRIMARY KEY,
  title TEXT,
  author TEXT,
  available INTEGER DEFAULT 1,
  borrowedBy TEXT
);
`);