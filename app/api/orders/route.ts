import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { verifyJWT } from "@/lib/jwt";

export async function GET(request: NextRequest) {
  const token = request.cookies.get("nextshop_auth_token")?.value;
  if (!token) {
    return NextResponse.json({ success: false, error: "Unauthorized access" }, { status: 401 });
  }

  const payload = await verifyJWT(token);
  if (!payload) {
    return NextResponse.json({ success: false, error: "Invalid login session" }, { status: 401 });
  }

  try {
    // If Admin, load all database orders. If standard customer, filter by userId.
    const where = payload.role === "ADMIN" ? {} : { userId: payload.userId };
    
    const orders = await prisma.order.findMany({
      where,
      include: {
        items: {
          include: { product: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ success: true, orders });
  } catch (error) {
    console.error("API orders GET error:", error);
    return NextResponse.json({ success: false, error: "Database error." }, { status: 500 });
  }
}
