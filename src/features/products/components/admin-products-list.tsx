"use client";

import { useProducts } from "../api/use-products";
import { useDeleteProduct } from "../api/use-delete-product";
import Link from "next/link";

export function AdminProductsList() {
  const { data, isLoading, isError } = useProducts();
  const { mutate: deleteProduct, isPending } = useDeleteProduct();

  if (isLoading) return <div>Loading products...</div>;
  if (isError) return <div>Failed to load products.</div>;
  if (!data?.length) return <div>No products yet.</div>;

  return (
    <div className="space-y-4">
      {data.map((product) => (
        <div key={product.id} className="rounded-xl border p-4">
          <h2 className="text-lg font-semibold">{product.name}</h2>
          <p className="text-sm text-gray-600">{product.description}</p>
          <p className="text-sm">Published: {String(product.isPublished)}</p>
          <p className="text-sm">Variants: {product.variants.length}</p>

          <button
            disabled={isPending}
            onClick={() => deleteProduct(product.id)}
            className="mt-3 rounded bg-red-600 px-3 py-2 text-sm text-white disabled:opacity-50"
          >
            Delete
          </button>
          <Link
            href={`/admin/products/${product.id}/edit`}
            className="mt-3 mr-3 inline-block rounded border px-3 py-2 text-sm"
          >
            Edit
          </Link>
        </div>
      ))}
    </div>
  );
}
