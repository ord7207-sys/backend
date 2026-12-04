// นำเข้า NextResponse จาก next/server เพื่อใช้จัดการและส่งค่า HTTP Response กลับไปยังไคลเอนต์
import { NextResponse } from "next/server";
import db from '../../../lib/db';



export async function DELETE(_request, { params }) {
  try {
    const { id } = await params;
    const userId = Number(id);

    if (!Number.isInteger(userId) || userId <= 0) {
      return NextResponse.json(
        { success: false, message: "Invalid user ID" },
        { status: 400 }
      );
    }

    const [result] = await db.query(
      "DELETE FROM tbl_users WHERE id = ?",
      [userId]
    );

    if (result.affectedRows === 0) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    console.log({ success: true, message: `ลบข้อมูลผู้ใช้รหัส ${userId} สำเร็จ`, status: 200 });

    return NextResponse.json(
      {
        success: true,
        message: `ลบข้อมูลผู้ใช้รหัส ${userId} สำเร็จ`,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Database delete error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Database error",
      },
      { status: 500 }
    );
  }
}



export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const userId = Number(id);

    if (!Number.isInteger(userId) || userId <= 0) {
      return NextResponse.json(
        { status: 'error', message: 'Invalid user ID' },
        { status: 400 }
      );
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { status: 'error', message: 'Invalid JSON body' },
        { status: 400 }
      );
    }

    if (
      !body ||
      typeof body !== 'object' ||
      Array.isArray(body) ||
      typeof body.firstname !== 'string' ||
      typeof body.fullname !== 'string' ||
      typeof body.lastname !== 'string' ||
      typeof body.username !== 'string' ||
      typeof body.status !== 'string'
    ) {
      return NextResponse.json(
        { status: 'error', message: 'All user fields must be strings' },
        { status: 400 }
      );
    }

    await db.query(
      `UPDATE tbl_users
       SET firstname = ?, fullname = ?, lastname = ?, username = ?, status = ?
       WHERE id = ?`,
      [
        body.firstname,
        body.fullname,
        body.lastname,
        body.username,
        body.status,
        userId,
      ]
    );

    const [rows] = await db.query(
      `SELECT id, firstname, fullname, lastname, username, status
       FROM tbl_users
       WHERE id = ?
       LIMIT 1`,
      [userId]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { status: 'error', message: 'User not found' },
        { status: 404 }
      );
    }

    console.log({ success: true, message: `อัปเดตข้อมูลผู้ใช้รหัส ${userId} สำเร็จ`, status: 200 });

    return NextResponse.json({
      status: 'ok',
      data: rows[0],
    });
  } catch (error) {
    console.error('Database update error:', error);
    return NextResponse.json(
      {
        status: 'error',
        message: 'Database error',
      },
      { status: 500 }
    );
  }
}



export async function GET(request, context) {
  try {
    // 1. รับ ID จาก URL
    const { id } = await context.params;

    // 2. แปลง ID เป็นตัวเลข
    const userId = Number(id);

    // 3. ตรวจสอบ ID
    if (!Number.isInteger(userId) || userId <= 0) {
      return NextResponse.json(
        { status: 'error', message: 'Invalid user ID' },
        { status: 400 }
      );
    }

    // 4. ค้นหาข้อมูลในฐานข้อมูล
    const [rows] = await db.query(
      `SELECT id, firstname, fullname, lastname,
              username, status
       FROM tbl_users
       WHERE id = ?
       LIMIT 1`,
      [userId]
    );

    // 5. ตรวจสอบว่าพบข้อมูลหรือไม่
    if (rows.length === 0) {
      return NextResponse.json(
        { status: 'error', message: 'User not found' },
        { status: 404 }
      );
    }

    // 6. ส่งข้อมูลกลับ
    return NextResponse.json({
      status: 'ok',
      data: rows[0],
    });

  } catch (err) {
    console.error('Database query error:', err);

    return NextResponse.json(
      { status: 'error', message: 'Database error' },
      { status: 500 }
    );
  }
}