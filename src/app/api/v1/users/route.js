import bcrypt from 'bcryptjs';

import pool from '../../../lib/db';

import { ok, fail } from '../../../lib/response';

import { validateUser } from '../../../lib/validate';

const FIELDS = 'id, firstname, lastname, fullname, username, status, created_at, updated_at';

export async function GET(request) {
  const q = '%' + (request.nextUrl.searchParams.get('q') || '') + '%';

  try {
    const [rows] = await pool.query(
      'SELECT ' + FIELDS + ' FROM tbl_users WHERE fullname LIKE ? OR username LIKE ? ORDER BY id',
      [q, q]
    );

    return ok(rows);
  } catch (err) {
    console.error(err);
    return fail('เกิดข้อผิดพลาดในระบบ', 500);
  }
}

export async function POST(request) {
  const body = await request.json().catch(() => ({}));

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return fail('ข้อมูลต้องเป็น JSON object', 400);
  }

  const error = validateUser(body);

  if (error) return fail(error, 400);

  try {
    const hash = await bcrypt.hash(body.password, 10);
    const [result] = await pool.query(
      'INSERT INTO tbl_users (firstname, lastname, username, password, status) VALUES (?, ?, ?, ?, ?)',
      [body.firstname, body.lastname, body.username, hash, body.status || 'active']
    );
    const [rows] = await pool.query(
      'SELECT ' + FIELDS + ' FROM tbl_users WHERE id = ?',
      [result.insertId]
    );

    return ok(rows[0], 'เพิ่มผู้ใช้สำเร็จ', 201);
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') return fail('username นี้มีอยู่แล้ว', 409);

    console.error(err);
    return fail('เกิดข้อผิดพลาดในระบบ', 500);
  }
}
