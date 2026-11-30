import { Product } from "@/lib/products";
import LikeButton from "./LikeButton";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="rounded-2xl border border-slate-700 bg-slate-800 p-5">
      <div className="mb-5 flex-h-36 items-center just-center rounded-xl bg-slate-700 text-6xl">
        {product.icon}
      </div>

      <span className="text-sm text-blue-400">{product.category}</span>

      <h2 className="mt-2 text-xl font-semibold">{product.name}</h2>

      <div className="mt-5 flex items-center justify-between">
        <strong className="text-xl">${product.price}</strong>

        <LikeButton />
      </div>
    </article>
  );
}
