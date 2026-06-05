// src/app/(admin)/admin/products/create/page.tsx

import Link from "next/link";
import { CreateProductForm } from "@/features/products/components/create-product-form";

export default function CreateProductPage() {
  return (
    <div>
      <Link href="/admin/products" className="mb-6 inline-block text-sm">
        ← Back to products
      </Link>

      <h1 className="mb-6 text-2xl font-bold">Create Product</h1>

      <CreateProductForm />
    </div>
  );
}
