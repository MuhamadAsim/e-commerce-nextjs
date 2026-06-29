import ContactForm from "@/components/ContactForm";

// RENDER METHOD: SSG (Static Site Generation)
// This page does not rely on dynamic URL states and can be compiled statically.
export const dynamic = "force-static";

export default function ContactPage() {
  return (
    <div className="max-w-xl mx-auto px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-950 dark:text-zinc-50">
          Get in Touch
        </h1>
        <p className="mt-3 text-sm text-gray-500 dark:text-zinc-400">
          Have questions about the NextShop project or want to learn more? Drop us a line.
        </p>
      </div>

      <div className="border border-gray-100 dark:border-zinc-900 bg-white dark:bg-zinc-950 rounded-2xl p-6 sm:p-8 shadow-sm">
        <ContactForm />
      </div>
    </div>
  );
}
