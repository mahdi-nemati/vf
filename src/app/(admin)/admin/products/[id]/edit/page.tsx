import Link from "next/link";
import { EditProductForm } from "@/features/products/components/edit-product-form";

type EditProductPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditProductPage({
  params,
}: EditProductPageProps) {
  const { id } = await params;

  return (
    <div>
      <Link href="/admin/products" className="mb-6 inline-block text-sm">
        ← Back to products
      </Link>

      <h1 className="mb-6 text-2xl font-bold">Edit Product</h1>

      <EditProductForm id={id} />
    </div>
  );
}
