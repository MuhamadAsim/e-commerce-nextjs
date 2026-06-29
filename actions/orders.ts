"use server";

import { prisma } from "@/lib/db";
import { getCurrentUser } from "./auth";
import { revalidatePath } from "next/cache";

export async function createOrderAction(
  items: { productId: number; quantity: number; price: number }[],
  total: number
) {
  const user = await getCurrentUser();
  if (!user) {
    return { success: false, error: "You must be logged in to complete checkout." };
  }

  if (items.length === 0) {
    return { success: false, error: "Your cart is empty." };
  }

  try {
    // Run order writing in db transaction
    const order = await prisma.order.create({
      data: {
        userId: user.userId,
        total,
        status: "PENDING",
        items: {
          create: items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
          })),
        },
      },
    });

    // Revalidate dashboard/admin caches so order listings update instantly
    revalidatePath("/dashboard");
    revalidatePath("/admin");

    return { success: true, orderId: order.id };
  } catch (error) {
    console.error("Order creation error:", error);
    return { success: false, error: "An error occurred while writing order to database." };
  }
}
