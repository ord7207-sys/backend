// นำเข้า NextResponse จาก next/server เพื่อใช้จัดการและส่งค่า HTTP Response กลับไปยังไคลเอนต์
import { NextResponse } from "next/server";

//================================================================================
// GET By ID Function (/src/app/api/users/[id]/route.js)
//================================================================================
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    console.log({ success: true, message: `ดึงข้อมูลผู้คนที่ ${id} ใช้สำเร็จ`, status: 200 });

    return NextResponse.json(
      {
        success: true,
        message: `ดึงข้อมูลผู้ใช้สำเร็จคนที่ ${id}`,
      },
      { status: 200 }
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

//================================================================================
// GET By ID Function (/src/app/api/users/[id]/route.js)
//================================================================================
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    console.log({ success: true, message: `ลบข้อมูลผู้คนที่ ${id} สำเร็จ`, status: 200 });

    return NextResponse.json(
      {
        success: true,
        message: "ลบข้อมูลผู้ใช้สำเร็จ",
      },
      { status: 200 }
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





export async function PUT(request, { params }) {
  try {
    // รับ ID จาก URL
    const { id } = await params;

    // อ่านข้อมูล JSON เพียงครั้งเดียว
    const text = await request.text();

    // ตรวจสอบว่ามีข้อมูลส่งมาหรือไม่
    if (!text.trim()) {
      return NextResponse.json(
        {
          success: false,
          message: "กรุณาส่งข้อมูลใน Body"
        },
        { status: 400 }
      );
    }

    // แปลงข้อความเป็น JSON
    let body;

    try {
      body = JSON.parse(text);
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: "รูปแบบ JSON ไม่ถูกต้อง"
        },
        { status: 400 }
      );
    }

    // ตรวจสอบ JSON object
    if (
      !body ||
      typeof body !== "object" ||
      Array.isArray(body)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "ข้อมูลต้องเป็น JSON object"
        },
        { status: 400 }
      );
    }

    const { name, email } = body;

    // ตรวจสอบข้อมูล
    if (!name || !email) {
      return NextResponse.json(
        {
          success: false,
          message: "กรุณากรอกชื่อและอีเมล"
        },
        { status: 400 }
      );
    }

    // ส่งผลลัพธ์
    return NextResponse.json(
      {
        success: true,
        message: `อัปเดตข้อมูลผู้ใช้ ID ${id} สำเร็จ`,
        data: {
          id,
          name,
          email
        }
      },
      { status: 200 }
    );

  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "เกิดข้อผิดพลาดภายในเซิร์ฟเวอร์",
        error: error.message
      },
      { status: 500 }
    );
  }
}




export async function POST(request, { params }) {
  try {
    const { id } = await params;
    console.log({ success: true, message: `เพิ่มข้อมูลผู้คนที่ ${id} สำเร็จ`, status: 201 });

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