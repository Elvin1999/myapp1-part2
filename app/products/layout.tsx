import LayoutCounter from "@/components/LayoutCounter";
import Link from "next/link";
import { ReactNode } from "react";

const categories = ["Laptop", "Smartphone", "Audio", "Accessories"];

export default function ProductsLayout({ children }: { children: ReactNode }) {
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
