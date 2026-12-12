import fs from "node:fs";
import path from "node:path";
import pg from "pg";
import { hashAdminPassword } from "../src/lib/admin-password.js";

function loadEnv() {
  for (const filename of [".env.local", ".env"]) {
    const filePath = path.resolve(process.cwd(), filename);
    if (fs.existsSync(filePath)) {
      if (typeof process.loadEnvFile === "function") {
        process.loadEnvFile(filePath);
      }
      break;
    }
  }
}

async function main() {
  loadEnv();

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    console.error("Error: DATABASE_URL is not set in .env.local or environment.");
    process.exit(1);
  }

  const shouldSeed = process.argv.includes("--seed");
  const isLocal =
    connectionString.includes("localhost") ||
    connectionString.includes("127.0.0.1");

  const pool = new pg.Pool({
    connectionString,
    ssl: isLocal ? false : { rejectUnauthorized: false },
  });

  try {
    const schemaSql = fs.readFileSync(
      path.resolve(process.cwd(), "db/schema.sql"),
      "utf8"
    );
    await pool.query(schemaSql);
    console.log("Applied db/schema.sql successfully.");

    const existingAdmin = await pool.query(
      "SELECT 1 FROM admin_users LIMIT 1"
    );
    if (existingAdmin.rowCount) {
      console.log("Admin account already exists; credentials were not changed.");
    } else {
      const adminPassword = process.env.ADMIN_PASSWORD;
      if (!adminPassword) {
        throw new Error(
          "ADMIN_PASSWORD is required to initialize the admin account. Set it in .env.local and rerun the migration."
        );
      }

      const adminUsername = (process.env.ADMIN_USERNAME || "admin")
        .trim()
        .toLowerCase();
      if (!adminUsername) {
        throw new Error("ADMIN_USERNAME must not be empty.");
      }

      const passwordHash = await hashAdminPassword(adminPassword);
      await pool.query(
        `INSERT INTO admin_users (username, password_hash)
         VALUES ($1, $2)
         ON CONFLICT (id) DO NOTHING`,
        [adminUsername, passwordHash]
      );
      console.log("Initialized the admin account.");
    }

    if (shouldSeed) {
      const seedSql = fs.readFileSync(
        path.resolve(process.cwd(), "db/seed.sql"),
        "utf8"
      );
      await pool.query(seedSql);
      console.log("Applied db/seed.sql successfully.");
    }
  } finally {
    await pool.end();
  }
}

main().catch((err) => {
  console.error("Migration failed:", err);
  process.exit(1);
});
