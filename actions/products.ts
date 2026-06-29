"use server";

import { prisma } from "@/lib/db";
import { getCurrentUser } from "./auth";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const productSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  price: z.preprocess((val) => parseFloat(val as string), z.number().min(0.01, "Price must be greater than 0")),
  image: z.string().url("Invalid image URL"),
  categoryId: z.preprocess((val) => parseInt(val as string, 10), z.number()),
  inventory: z.preprocess((val) => parseInt(val as string, 10), z.number().min(0, "Inventory cannot be negative")),
});

// Admin verification helper
async function verifyAdmin() {
  const user = await getCurrentUser();
  if (!user || user.role !== "ADMIN") {
    throw new Error("Unauthorized: Administrative access required.");
  }
}

export async function createProductAction(data: z.infer<typeof productSchema>) {
  await verifyAdmin();

  const parsed = productSchema.safeParse(data);
  if (!parsed.success) {
    return { success: false, error: parsed.error.errors[0].message };
  }

  try {
    const product = await prisma.product.create({
      data: parsed.data,
    });

    // Purge related static cache lists
    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath("/admin/products");

    return { success: true, productId: product.id };
  } catch (error) {
    console.error("Product creation error:", error);
    return { success: false, error: "Database error occurred." };
  }
}

export async function updateProductAction(id: number, data: z.infer<typeof productSchema>) {
  await verifyAdmin();

  const parsed = productSchema.safeParse(data);
  if (!parsed.success) {
    return { success: false, error: parsed.error.errors[0].message };
  }

  try {
    const product = await prisma.product.update({
      where: { id },
      data: parsed.data,
    });

    // Purge caches including details path segment
    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath(`/products/${id}`);
    revalidatePath("/admin/products");
    revalidatePath(`/admin/products/${id}/edit`);

    return { success: true, productId: product.id };
  } catch (error) {
    console.error("Product edit error:", error);
    return { success: false, error: "Database error occurred." };
  }
}

export async function deleteProductAction(id: number) {
  await verifyAdmin();

  try {
    // Delete order items that point to this product first, or let foreign keys handle it.
    // In our schema, we did not specify cascade deletion on OrderItem for Product,
    // so we delete them manually to prevent SQLite constraint failures.
    await prisma.orderItem.deleteMany({
      where: { productId: id },
    });

    await prisma.product.delete({
      where: { id },
    });

    // Purge related static cache lists
    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath(`/products/${id}`);
    revalidatePath("/admin/products");

    return { success: true };
  } catch (error) {
    console.error("Product deletion error:", error);
    return { success: false, error: "Database error occurred." };
  }
}
