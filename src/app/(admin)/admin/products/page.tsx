// src/app/(admin)/admin/products/page.tsx

import Link from "next/link";
import { AdminProductsList } from "@/features/products/components/admin-products-list";

export default function AdminProductsPage() {
  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Products</h1>

        <Link
          href="/admin/products/create"
          className="rounded bg-black px-4 py-2 text-sm text-white"
        >
          Create Product
        </Link>
      </div>

      <AdminProductsList />
    </div>
  );
}
