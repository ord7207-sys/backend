import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import db from '../../lib/db';

//================================================================================
// GET Function (/src/app/api/users/route.js)
//================================================================================
export async function GET() {
  try {
    const [rows] = await db.query(
      `SELECT id, firstname, fullname, lastname, username, status, created_at, updated_at
       FROM tbl_users`
    );
    console.log({ success: true, message: "ดึงข้อมูลผู้ใช้สำเร็จ", status: 200 });

    return NextResponse.json(
      {
        status: 'ok',
        total: rows.length,
        data: rows,
        success: true,
        message: "ดึงข้อมูลผู้ใช้สำเร็จ",
      },
      { status: 200 }
    );
  } catch (err) {
    console.error('Database query error:', err);
    return NextResponse.json(
      {
        success: false,
        message: "เกิดข้อผิดพลาดภายในเซิร์ฟเวอร์",
        error: 'Database error',
      },
      { status: 500 }
    );
  }
}

//================================================================================
// POST Function (/src/app/api/users/route.js)
//================================================================================
export async function POST(request) {
  try {
    const text = await request.text();
    if (!text.trim()) {
      return NextResponse.json(
        { success: false, message: "กรุณาส่งข้อมูลใน Body" },
        { status: 400 }
      );
    }

    let body;
    try {
      body = JSON.parse(text);
    } catch {
      return NextResponse.json(
        { success: false, message: "รูปแบบ JSON ไม่ถูกต้อง" },
        { status: 400 }
      );
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { success: false, message: "ข้อมูลต้องเป็น JSON object" },
        { status: 400 }
      );
    }

    const {
      firstname,
      fullname,
      lastname,
      username,
      password,
      status = "active",
    } = body;
    if (
      typeof firstname !== "string" ||
      typeof fullname !== "string" ||
      typeof lastname !== "string" ||
      typeof username !== "string" ||
      typeof password !== "string" ||
      typeof status !== "string" ||
      !firstname.trim() ||
      !fullname.trim() ||
      !lastname.trim() ||
      !username.trim() ||
      !password ||
      !status.trim()
    ) {
      return NextResponse.json(
        { success: false, message: "กรุณากรอก firstname, fullname, lastname, username และ password ให้ครบถ้วน" },
        { status: 400 }
      );
    }

    const trimmedUsername = username.trim();
    const [existing] = await db.query(
      "SELECT id FROM tbl_users WHERE username = ? LIMIT 1",
      [trimmedUsername]
    );
    if (existing.length > 0) {
      return NextResponse.json(
        { success: false, message: "Username นี้ถูกใช้งานแล้ว" },
        { status: 409 }
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await db.query(
      `INSERT INTO tbl_users
       (firstname, fullname, lastname, username, password, status)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        firstname.trim(),
        fullname.trim(),
        lastname.trim(),
        trimmedUsername,
        hashedPassword,
        status.trim(),
      ]
    );

    console.log({ success: true, message: `เพิ่มข้อมูลผู้ใช้ ID ${result.insertId} สำเร็จ`, status: 201 });

    return NextResponse.json({
      success: true,
      message: `เพิ่มข้อมูลผู้ใช้ ID ${result.insertId} สำเร็จ`,
      data: {
        id: result.insertId,
        firstname: firstname.trim(),
        fullname: fullname.trim(),
        lastname: lastname.trim(),
        username: trimmedUsername,
        password: hashedPassword, 
        status: status.trim(),
      },
    }, { status: 201 });
  } catch (error) {
    console.error("Database query error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Database error",
      },
      { status: 500 }
    );
  }
}