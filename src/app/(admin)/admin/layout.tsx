// src/app/(admin)/admin/layout.tsx

import Link from "next/link";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen">
      <aside className="fixed left-0 top-0 h-screen w-64 border-r bg-white p-6">
        <h1 className="mb-8 text-xl font-bold">Veelura Admin</h1>

        <nav className="space-y-3">
          <Link href="/admin/products" className="block text-sm font-medium">
            Products
          </Link>
        </nav>
      </aside>

      <main className="ml-64 p-8">{children}</main>
    </div>
  );
}
