"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { contactAction } from "@/actions/forms";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactForm() {
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setStatus(null);
    const res = await contactAction(data);
    if (res.success) {
      setStatus({ type: "success", message: res.message || "Message sent!" });
      reset();
    } else {
      setStatus({ type: "error", message: res.error || "Failed to submit." });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div>
        <label htmlFor="name" className="block text-xs font-semibold text-gray-700 dark:text-zinc-300 uppercase tracking-wider">
          Full Name
        </label>
        <input
          id="name"
          type="text"
          {...register("name")}
          className="mt-1.5 block w-full rounded-xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 px-4 py-3 text-sm text-gray-900 dark:text-zinc-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent transition-all"
          placeholder="Jane Doe"
        />
        {errors.name && <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400 font-medium">{errors.name.message}</p>}
      </div>

      <div>
        <label htmlFor="email" className="block text-xs font-semibold text-gray-700 dark:text-zinc-300 uppercase tracking-wider">
          Email Address
        </label>
        <input
          id="email"
          type="email"
          {...register("email")}
          className="mt-1.5 block w-full rounded-xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 px-4 py-3 text-sm text-gray-900 dark:text-zinc-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent transition-all"
          placeholder="jane@example.com"
        />
        {errors.email && <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400 font-medium">{errors.email.message}</p>}
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-semibold text-gray-700 dark:text-zinc-300 uppercase tracking-wider">
          Your Message
        </label>
        <textarea
          id="message"
          rows={4}
          {...register("message")}
          className="mt-1.5 block w-full rounded-xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 px-4 py-3 text-sm text-gray-900 dark:text-zinc-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent transition-all resize-none"
          placeholder="How can we help you?"
        />
        {errors.message && <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400 font-medium">{errors.message.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full inline-flex justify-center items-center px-6 py-3 border border-transparent text-sm font-semibold rounded-xl text-white bg-indigo-600 hover:bg-indigo-500 transition-colors shadow disabled:opacity-50 cursor-pointer"
      >
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>

      {status && (
        <p className={`text-sm text-center font-medium mt-3 ${status.type === "success" ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`}>
          {status.message}
        </p>
      )}
    </form>
  );
}
