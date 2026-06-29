"use client";

import { deleteProductAction } from "@/actions/products";
import { useTransition } from "react";
import { Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";

type DeleteProductButtonProps = {
  id: number;
};

export default function DeleteProductButton({ id }: DeleteProductButtonProps) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this product?")) {
      startTransition(async () => {
        const res = await deleteProductAction(id);
        if (res.success) {
          router.refresh();
        } else {
          alert(res.error || "Failed to delete product.");
        }
      });
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      className="p-1.5 rounded-lg text-rose-550 hover:bg-rose-50 dark:hover:bg-rose-950/20 disabled:opacity-50 transition-colors cursor-pointer"
      aria-label="Delete product"
    >
      <Trash2 className="w-4 h-4" />
    </button>
  );
}
