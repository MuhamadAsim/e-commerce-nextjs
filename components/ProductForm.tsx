"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { createProductAction, updateProductAction } from "@/actions/products";
import { useRouter } from "next/navigation";
import { useState } from "react";

const productSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  price: z.preprocess((val) => parseFloat(val as string), z.number().min(0.01, "Price must be greater than 0")),
  image: z.string().url("Invalid image URL"),
  categoryId: z.preprocess((val) => parseInt(val as string, 10), z.number()),
  inventory: z.preprocess((val) => parseInt(val as string, 10), z.number().min(0, "Inventory cannot be negative")),
});

type ProductFormData = z.infer<typeof productSchema>;

type ProductFormProps = {
  categories: { id: number; name: string }[];
  initialProduct?: {
    id: number;
    name: string;
    description: string;
    price: number;
    image: string;
    categoryId: number;
    inventory: number;
  };
};

export default function ProductForm({ categories, initialProduct }: ProductFormProps) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: initialProduct
      ? {
          name: initialProduct.name,
          description: initialProduct.description,
          price: initialProduct.price,
          image: initialProduct.image,
          categoryId: initialProduct.categoryId,
          inventory: initialProduct.inventory,
        }
      : {
          name: "",
          description: "",
          price: 29.99,
          image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60",
          categoryId: categories[0]?.id || 1,
          inventory: 10,
        },
  });

  const onSubmit = async (data: ProductFormData) => {
    setError(null);
    let res;
    if (initialProduct) {
      res = await updateProductAction(initialProduct.id, data);
    } else {
      res = await createProductAction(data);
    }

    if (res.success) {
      router.refresh();
      router.push("/admin/products");
    } else {
      setError(res.error || "Failed to save product.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 bg-white dark:bg-zinc-950 p-6 sm:p-8 border border-gray-150 dark:border-zinc-900 rounded-2xl shadow-sm" noValidate>
      {error && (
        <div className="p-4 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/35 rounded-xl text-xs text-rose-600 dark:text-rose-450 font-medium">
          {error}
        </div>
      )}

      <div>
        <label htmlFor="name" className="block text-xs font-semibold text-gray-700 dark:text-zinc-300 uppercase tracking-wider mb-1.5">
          Product Title
        </label>
        <input
          id="name"
          type="text"
          {...register("name")}
          className="block w-full rounded-xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 px-4 py-2.5 text-xs text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="Premium Leather Wallet"
        />
        {errors.name && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400 font-medium">{errors.name.message}</p>}
      </div>

      <div>
        <label htmlFor="description" className="block text-xs font-semibold text-gray-700 dark:text-zinc-300 uppercase tracking-wider mb-1.5">
          Product Description
        </label>
        <textarea
          id="description"
          rows={3}
          {...register("description")}
          className="block w-full rounded-xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 px-4 py-2.5 text-xs text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
          placeholder="Details about product materials, design, and size specifications..."
        />
        {errors.description && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400 font-medium">{errors.description.message}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="price" className="block text-xs font-semibold text-gray-700 dark:text-zinc-300 uppercase tracking-wider mb-1.5">
            Unit Price ($)
          </label>
          <input
            id="price"
            type="number"
            step="0.01"
            {...register("price")}
            className="block w-full rounded-xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 px-4 py-2.5 text-xs text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          {errors.price && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400 font-medium">{errors.price.message}</p>}
        </div>

        <div>
          <label htmlFor="inventory" className="block text-xs font-semibold text-gray-700 dark:text-zinc-300 uppercase tracking-wider mb-1.5">
            Inventory Units
          </label>
          <input
            id="inventory"
            type="number"
            {...register("inventory")}
            className="block w-full rounded-xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 px-4 py-2.5 text-xs text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          {errors.inventory && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400 font-medium">{errors.inventory.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="categoryId" className="block text-xs font-semibold text-gray-700 dark:text-zinc-300 uppercase tracking-wider mb-1.5">
            Store Category
          </label>
          <select
            id="categoryId"
            {...register("categoryId")}
            className="block w-full rounded-xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 px-4 py-2.5 text-xs text-gray-700 dark:text-zinc-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
          {errors.categoryId && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400 font-medium">{errors.categoryId.message}</p>}
        </div>

        <div>
          <label htmlFor="image" className="block text-xs font-semibold text-gray-700 dark:text-zinc-300 uppercase tracking-wider mb-1.5">
            Photo URL
          </label>
          <input
            id="image"
            type="text"
            {...register("image")}
            className="block w-full rounded-xl bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 px-4 py-2.5 text-xs text-gray-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          {errors.image && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400 font-medium">{errors.image.message}</p>}
        </div>
      </div>

      <div className="flex gap-4 pt-4 border-t border-gray-150 dark:border-zinc-900/50">
        <button
          type="button"
          onClick={() => router.push("/admin/products")}
          className="flex-grow px-5 py-3 border border-gray-200 dark:border-zinc-800 text-gray-700 dark:text-zinc-300 text-xs font-semibold rounded-xl hover:bg-gray-50 dark:hover:bg-zinc-900 cursor-pointer text-center"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex-grow px-5 py-3 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl shadow cursor-pointer disabled:opacity-50"
        >
          {isSubmitting ? "Saving..." : initialProduct ? "Update Product" : "Create Product"}
        </button>
      </div>
    </form>
  );
}
