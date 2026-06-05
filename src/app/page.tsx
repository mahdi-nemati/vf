import Link from "next/link";

export default function StoreHomePage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Veelura Storefront</h1>

      <Link href="/admin/products" className="mt-6 inline-block underline">
        Go to Admin Products
      </Link>
    </main>
  );
}
