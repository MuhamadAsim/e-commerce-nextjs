"use server";

import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export async function contactAction(data: z.infer<typeof contactSchema>) {
  const parsed = contactSchema.safeParse(data);
  if (!parsed.success) {
    return { success: false, error: parsed.error.errors[0].message };
  }

  // Simulate storing message in a contact table or emailing admin
  console.log("Contact Form Received:", parsed.data);
  await new Promise((resolve) => setTimeout(resolve, 600)); // Simulate networking lag
  return { success: true, message: "Thank you! Your message has been sent successfully." };
}

const newsletterSchema = z.object({
  email: z.string().email("Invalid email address"),
});

export async function newsletterAction(email: string) {
  const parsed = newsletterSchema.safeParse({ email });
  if (!parsed.success) {
    return { success: false, error: parsed.error.errors[0].message };
  }

  // Simulate subscribing user
  console.log("Newsletter Subscription Request:", email);
  await new Promise((resolve) => setTimeout(resolve, 400)); // Simulate networking lag
  return { success: true, message: "Awesome! You have successfully subscribed to NextShop newsletters." };
}
