import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { verifyJWT } from "@/lib/jwt";

type RouteParams = {
  params: Promise<{ id: string }>;
};

export async function GET(request: NextRequest, { params }: RouteParams) {
  // CRITICAL Next.js 15: params is a Promise and must be awaited.
  const resolvedParams = await params;
  const id = parseInt(resolvedParams.id, 10);
  
  if (isNaN(id)) {
    return NextResponse.json({ success: false, error: "Invalid product ID format." }, { status: 400 });
  }

  try {
    const product = await prisma.product.findUnique({
      where: { id },
      include: { category: true },
    });
    
    if (!product) {
      return NextResponse.json({ success: false, error: "Product not found." }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, product });
  } catch (error) {
    console.error("API GET product error:", error);
    return NextResponse.json({ success: false, error: "Database error." }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
  const resolvedParams = await params;
  const id = parseInt(resolvedParams.id, 10);
  
  if (isNaN(id)) {
    return NextResponse.json({ success: false, error: "Invalid product ID format." }, { status: 400 });
  }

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
    const product = await prisma.product.update({
      where: { id },
      data: {
        name: body.name,
        description: body.description,
        price: body.price ? parseFloat(body.price) : undefined,
        image: body.image,
        categoryId: body.categoryId ? parseInt(body.categoryId, 10) : undefined,
        inventory: body.inventory ? parseInt(body.inventory, 10) : undefined,
      },
    });
    
    return NextResponse.json({ success: true, product });
  } catch (error) {
    console.error("API PUT product error:", error);
    return NextResponse.json({ success: false, error: "Database error." }, { status: 400 });
  }
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  const resolvedParams = await params;
  const id = parseInt(resolvedParams.id, 10);
  
  if (isNaN(id)) {
    return NextResponse.json({ success: false, error: "Invalid product ID format." }, { status: 400 });
  }

  const token = request.cookies.get("nextshop_auth_token")?.value;
  if (!token) {
    return NextResponse.json({ success: false, error: "Unauthorized access" }, { status: 401 });
  }

  const payload = await verifyJWT(token);
  if (!payload || payload.role !== "ADMIN") {
    return NextResponse.json({ success: false, error: "Forbidden: Admin access only" }, { status: 403 });
  }

  try {
    // Delete referenced order items manually first to avoid SQLite constraints checks failing
    await prisma.orderItem.deleteMany({
      where: { productId: id },
    });

    await prisma.product.delete({
      where: { id },
    });
    
    return NextResponse.json({ success: true, message: "Product deleted successfully." });
  } catch (error) {
    console.error("API DELETE product error:", error);
    return NextResponse.json({ success: false, error: "Database error." }, { status: 500 });
  }
}
