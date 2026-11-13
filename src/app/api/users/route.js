import { NextResponse } from "next/server";
import db from '../../lib/db';

//================================================================================
// GET Function (/src/app/api/users/route.js)
//================================================================================
export async function GET() {
  try {
    const [rows] = await db.query('SELECT * FROM tbl_users');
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
    const body = JSON.parse(text);

    console.log({ success: true, message: "เพิ่มข้อมูลผู้ใช้สำเร็จ", status: 201 });

    return NextResponse.json(
      {
        success: true,
        message: "เพิ่มข้อมูลผู้ใช้สำเร็จ",
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "เกิดข้อผิดพลาดภายในเซิร์ฟเวอร์",
        error: error instanceof Error ? error.message : "Internal Server Error",
      },
      { status: 500 }
    );
  }
}