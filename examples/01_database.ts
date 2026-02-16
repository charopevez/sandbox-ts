/**
 * Database CRUD Examples — TypeScript + pg
 * Run: npm run db   (or: npx tsx examples/01_database.ts)
 */

import { getDB } from "../src/db.js";

const pool = getDB();
console.log("✅ Connected to database!");

// --- LIST USERS ---
console.log("\n=== LIST USERS ===");
const { rows: users } = await pool.query(
  "SELECT id, name, email FROM users ORDER BY id"
);
for (const u of users) {
  console.log(`  [${u.id}] ${u.name} (${u.email})`);
}

// --- GET USER BY ID ---
console.log("\n=== GET USER BY ID ===");
const { rows: [user] } = await pool.query(
  "SELECT id, name, email FROM users WHERE id = $1",
  [1]
);
if (user) {
  console.log(`  Found: ${user.name} (${user.email})`);
}

// --- CREATE USER ---
console.log("\n=== CREATE USER ===");
const { rows: [newUser] } = await pool.query(
  "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING id, name",
  ["Dave", "dave@example.com"]
);
console.log(`  Created: [${newUser.id}] ${newUser.name}`);

// --- UPDATE USER ---
console.log("\n=== UPDATE USER ===");
const updateResult = await pool.query(
  "UPDATE users SET name = $1 WHERE id = $2",
  ["David", newUser.id]
);
console.log(`  Updated ${updateResult.rowCount} row(s)`);

// --- TRANSACTION ---
console.log("\n=== TRANSACTION ===");
const client = await pool.connect();
try {
  await client.query("BEGIN");

  const { rows: [eve] } = await client.query(
    "INSERT INTO users (name, email) VALUES ($1, $2) RETURNING id",
    ["Eve", "eve@example.com"]
  );

  await client.query(
    "INSERT INTO tasks (user_id, title) VALUES ($1, $2)",
    [eve.id, "Join the team"]
  );

  await client.query("COMMIT");
  console.log(`  Created user ${eve.id} with task`);
} catch (e) {
  await client.query("ROLLBACK");
  console.error("  Transaction failed:", e);
} finally {
  client.release();
}

// --- JOIN QUERY ---
console.log("\n=== TASKS WITH USERS ===");
const { rows: tasks } = await pool.query(`
  SELECT t.id, t.title, t.done, u.name
  FROM tasks t
  JOIN users u ON u.id = t.user_id
  ORDER BY t.id
`);
for (const t of tasks) {
  const status = t.done ? "✅" : "⬜";
  console.log(`  ${status} [${t.id}] ${t.title} (assigned to ${t.name})`);
}

// --- DELETE ---
console.log("\n=== DELETE USER ===");
const deleteResult = await pool.query("DELETE FROM users WHERE id = $1", [
  newUser.id,
]);
console.log(`  Deleted ${deleteResult.rowCount} row(s)`);

console.log("\n✅ All database examples done!");
await pool.end();