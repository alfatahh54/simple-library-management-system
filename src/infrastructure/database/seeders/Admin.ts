import bcrypt from "bcrypt";
import { v4 as uuid } from "uuid";
import { db } from "../sqlite";

export async function seedAdmin() {
  const existing = db
    .prepare("SELECT * FROM members WHERE email = ?")
    .get("admin@library.com");

  if (existing) {
    console.log("✅ Admin already exists");
    return;
  }

  const hashedPassword = await bcrypt.hash("admin123", 10);

  db.prepare(
    "INSERT INTO members (id, name, email, password, role) VALUES (?, ?, ?, ?, ?)"
  ).run(
    uuid(),
    "Super Admin",
    "admin@library.com",
    hashedPassword,
    "ADMIN"
  );
}