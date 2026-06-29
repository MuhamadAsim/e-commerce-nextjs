import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { verifyJWT } from "@/lib/jwt";

// CACHING DEMONSTRATION
// GET /api/products demonstrates fetch caching.
// Dynamic queries (search filters) bypass caching (no-store).
// General listing uses revalidation.
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search") || "";

  try {
    const products = await prisma.product.findMany({
      where: search ? { name: { contains: search } } : undefined,
      include: { category: true },
    });

    const cacheHeader = search
      ? "no-store, no-cache, must-revalidate" // Dynamic data: do NOT cache
      : "public, max-age=60, stale-while-revalidate=30"; // Static revalidation: cache for 60 seconds

    return NextResponse.json(
      { success: true, products },
      {
        headers: {
          "Cache-Control": cacheHeader,
        },
      }
    );
  } catch (error) {
    console.error("API products error:", error);
    return NextResponse.json({ success: false, error: "Database error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const token = request.cookies.get("nextshop_auth_token")?.value;
  if (!token) {
    return NextResponse.json({ success: false, error: "Unauthorized access" }, { status: 401 });
  }

  const payload = await verifyJWT(token);
  if (!payload || payload.role !== "ADMIN") {
    return NextResponse.json({ success: false, error: "Forbidden: Admin access only" }, { status: 403 });
  }

  try {
    const body = await request.json();
    const product = await prisma.product.create({
      data: {
        name: body.name,
        description: body.description,
        price: parseFloat(body.price),
        image: body.image,
        categoryId: parseInt(body.categoryId, 10),
        inventory: parseInt(body.inventory, 10),
      },
    });

    return NextResponse.json({ success: true, product }, { status: 201 });
  } catch (error) {
    console.error("API product creation error:", error);
    return NextResponse.json({ success: false, error: "Invalid product parameters" }, { status: 400 });
  }
}
