"use client";

import { useState } from "react";
import { newsletterAction } from "@/actions/forms";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    const res = await newsletterAction(email);
    setLoading(false);
    if (res.success) {
      setStatus({ type: "success", message: res.message || "Subscribed successfully!" });
      setEmail("");
    } else {
      setStatus({ type: "error", message: res.error || "An error occurred." });
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          placeholder="Enter your email address"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="px-4 py-3 rounded-xl bg-white/70 dark:bg-zinc-900/70 border border-gray-200 dark:border-zinc-800 text-gray-900 dark:text-zinc-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 flex-grow text-sm transition-all"
        />
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm transition-all disabled:opacity-50 cursor-pointer shadow-md hover:shadow-lg dark:shadow-indigo-900/30"
        >
          {loading ? "Joining..." : "Subscribe"}
        </button>
      </form>
      {status && (
        <p className={`mt-3 text-sm font-medium text-center ${status.type === "success" ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`}>
          {status.message}
        </p>
      )}
    </div>
  );
}
