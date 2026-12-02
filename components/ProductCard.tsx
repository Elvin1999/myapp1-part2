import Link from "next/link";
import type { Product } from "@/lib/products";

import Badge from "@/components/ui/Badge";
import LikeButton from "@/components/LikeButton";

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({
    product,
}: ProductCardProps) {
    return (
        <article
            className="
                group flex h-full flex-col overflow-hidden
                rounded-card border border-line
                bg-surface transition duration-300
                hover:-translate-y-1 hover:border-brand
                hover:shadow-xl
            "
        >
            <Link
                href={`/products/${product.id}`}
                className="block overflow-hidden"
            >
                <div
                    className="
                        flex aspect-[4/3] items-center
                        justify-center bg-slate-700/50
                        text-7xl transition-transform
                        duration-300 group-hover:scale-105
                    "
                >
                    {product.icon}
                </div>
            </Link>

            <div className="flex flex-1 flex-col p-5">
                <div className="mb-3 flex items-center
                                justify-between gap-2">
                    <Badge>
                        {product.category}
                    </Badge>

                    <Badge variant="success">
                        In Stock
                    </Badge>
                </div>

                <h2 className="text-xl font-bold">
                    {product.name}
                </h2>

                <p className="mt-2 line-clamp-2 text-sm text-muted">
                    {product.description}
                </p>

                <div className="mt-auto pt-5">
                    <p className="text-2xl font-bold text-blue-400">
                        ${product.price.toLocaleString("en-US")}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                        <Link
                            href={`/products/${product.id}`}
                            className="
                                inline-flex flex-1 items-center
                                justify-center rounded-lg
                                bg-brand px-3 py-2
                                text-sm font-semibold text-white
                                transition hover:bg-brand-hover
                            "
                        >
                            View Details
                        </Link>

                        <LikeButton />
                    </div>
                </div>
            </div>
        </article>
    );
}