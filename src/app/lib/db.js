import mysql from 'mysql2/promise';

// ใช้ pool เดียวทั้งโปรเจกต์ ทั้งตอน npm run dev และบน Vercel
const pool = globalThis.dbPool ?? mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  connectionLimit: 5,
  dateStrings: true,
});

if (process.env.NODE_ENV !== 'production') {
  globalThis.dbPool = pool;
}

export default pool;