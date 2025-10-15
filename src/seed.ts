import "dotenv/config";
import { db } from "./db";
import { usersTable } from "./db/schema";
import { eq } from "drizzle-orm";

async function seed() {
  console.log("🌱 Seeding database...");

  // Contoh data seed
  const users = [
    { name: "Alice", age: 25, email: "alice@example.com" },
    { name: "Bob", age: 30, email: "bob@example.com" },
    { name: "Charlie", age: 22, email: "charlie@example.com" },
  ];

  // Elak duplicate kalau email dah ada
  for (const user of users) {
    const existing = db.select().from(usersTable).where(eq(usersTable.email, user.email)).get();
    if (!existing) {
      db.insert(usersTable).values(user).run();
      console.log(`✅ Inserted ${user.name}`);
    } else {
      console.log(`⚠️ Skip ${user.name} (already exists)`);
    }
  }

  console.log("✅ Done seeding!");
}

seed();
