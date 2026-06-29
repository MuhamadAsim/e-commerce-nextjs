import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  // Create Users
  const hashedPassword = await bcrypt.hash("password123", 10);
  
  const admin = await prisma.user.create({
    data: {
      email: "admin@nextshop.com",
      password: hashedPassword,
      name: "Admin User",
      role: "ADMIN",
    },
  });

  const customer = await prisma.user.create({
    data: {
      email: "shopper@nextshop.com",
      password: hashedPassword,
      name: "Jane Shopper",
      role: "USER",
    },
  });

  // Create Categories
  const electronics = await prisma.category.create({
    data: { name: "Electronics", slug: "electronics" },
  });

  const clothing = await prisma.category.create({
    data: { name: "Clothing", slug: "clothing" },
  });

  const home = await prisma.category.create({
    data: { name: "Home & Kitchen", slug: "home-kitchen" },
  });

  // Create Products
  const products = [
    {
      name: "Premium Wireless Headphones",
      description: "Experience crystal clear sound with our active noise-cancelling headphones. Built for comfort and long listening sessions.",
      price: 199.99,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60",
      categoryId: electronics.id,
      inventory: 15,
    },
    {
      name: "Smart Watch Series X",
      description: "Track your health, fitness, and notifications with our latest sleek smart watch. 7-day battery life and swimproof.",
      price: 249.99,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60",
      categoryId: electronics.id,
      inventory: 10,
    },
    {
      name: "Mechanical Gaming Keyboard",
      description: "RGB mechanical keyboard with tactile switches for satisfying typing and gaming response.",
      price: 89.99,
      image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&auto=format&fit=crop&q=60",
      categoryId: electronics.id,
      inventory: 20,
    },
    {
      name: "Minimalist Cotton Hoodie",
      description: "Super soft, 100% organic cotton hoodie. Perfect for everyday lounging or casual outings.",
      price: 59.99,
      image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&auto=format&fit=crop&q=60",
      categoryId: clothing.id,
      inventory: 30,
    },
    {
      name: "Classic Denim Jacket",
      description: "Timeless denim jacket with a relaxed fit. Sturdy build, premium stitching.",
      price: 79.99,
      image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=500&auto=format&fit=crop&q=60",
      categoryId: clothing.id,
      inventory: 25,
    },
    {
      name: "Ergonomic Desk Chair",
      description: "Fully adjustable office chair designed for high comfort and lumbar support during long work hours.",
      price: 189.99,
      image: "https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=500&auto=format&fit=crop&q=60",
      categoryId: home.id,
      inventory: 8,
    },
    {
      name: "Double-Walled Espresso Glasses",
      description: "Set of 4 thermo-insulated borosilicate glasses. Keeps coffee hot while remaining cool to the touch.",
      price: 24.99,
      image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&auto=format&fit=crop&q=60",
      categoryId: home.id,
      inventory: 40,
    },
  ];

  for (const product of products) {
    await prisma.product.create({ data: product });
  }

  console.log("Database successfully seeded!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
