const { Pool, neonConfig } = require("@neondatabase/serverless");
const ws = require("ws");
require("dotenv").config();

neonConfig.webSocketConstructor = ws;

if (!process.env.DATABASE_URL) {
  console.error(
    "DATABASE_URL belum di-set! Isi di Vercel > Settings > Environment Variables lalu redeploy.",
  );
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

pool.on("error", (err, client) => {
  console.error(
    "Koneksi idle diputus otomatis oleh Neon (Ini normal):",
    err.message,
  );
});

module.exports = pool;
