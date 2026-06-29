import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const categories = await prisma.category.findMany();
    return NextResponse.json({ success: true, categories });
  } catch (error) {
    console.error("API categories GET error:", error);
    return NextResponse.json({ success: false, error: "Database error." }, { status: 500 });
  }
}
