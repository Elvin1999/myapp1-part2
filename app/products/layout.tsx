import LayoutCounter from "@/components/LayoutCounter";
import { getCategories } from "@/lib/api/products";
import Link from "next/link";
import { ReactNode } from "react";

export default async function ProductsLayout({
  children,
}: {
  children: ReactNode;
}) {
  const categories = await getCategories();

  return (
    <div className="grid gap-6 md:grid-cols-[220px_1fr]">
      <aside className="rounded-xl bg-slate-800 p-5">
        <h2 className="mb-5 text-xl font-bold">Categories</h2>

        <div className="flex flex-col gap-4">
          <Link href="/products">All Products</Link>

          {categories.map((category) => (
            <Link
              key={category}
              href={{ pathname: "/products", query: { category } }}
              className="capitalize hover:text-blue-400"
            >
              {category}
            </Link>
          ))}
        </div>
        {/* <LayoutCounter /> */}
      </aside>

      <section className="min-w-0">{children}</section>
    </div>
  );
}
