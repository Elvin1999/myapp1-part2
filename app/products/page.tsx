import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";

export default function ProductsPage() {
  return (
    <section>
      <h1 className="mb-2 text-4xl font-bold">Our Products</h1>

      <p className="mb-8 text-slate-400">
        Explore our latest technology products
      </p>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-colr-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
