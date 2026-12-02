import Link from "next/link";

import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import Badge from "@/components/ui/Badge";

export default function HomePage() {
    const featuredProducts = products.slice(0, 3);

    return (
        <div className="space-y-16">

            <section
                className="
                    grid items-center gap-10
                    overflow-hidden rounded-3xl
                    border border-line
                    bg-linear-to-br
                    from-slate-900 to-blue-950
                    p-8 md:grid-cols-2 md:p-14
                "
            >
                <div>
                    <Badge>
                        Next Generation Technology
                    </Badge>

                    <h1 className="mt-6 text-4xl
                                   font-bold leading-tight
                                   md:text-5xl lg:text-6xl">
                        Upgrade your
                        <span className="block text-blue-400">
                            digital world.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-lg text-muted
                                  md:text-lg">
                        Discover premium laptops, smartphones,
                        headphones and modern accessories
                        built for your everyday life.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-4">
                        <Link
                            href="/products"
                            className="rounded-lg bg-brand
                                       px-6 py-4 font-semibold
                                       text-white hover:bg-brand-hover"
                        >
                            Explore Products →
                        </Link>

                        <Link
                            href="/about"
                            className="rounded-lg border border-line
                                       px-6 py-4 font-semibold
                                       hover:bg-surface"
                        >
                            Learn More
                        </Link>
                    </div>
                </div>

                <div className="flex min-h-64 items-center
                                justify-center text-[100px]
                                md:text-[150px]">
                    💻
                </div>
            </section>

            <section>
                <div className="mb-8 flex flex-wrap
                                items-center justify-between gap-4">
                    <div>
                        <h2 className="text-3xl font-bold">
                            Featured Products
                        </h2>

                        <p className="mt-2 text-muted">
                            Discover our most popular devices.
                        </p>
                    </div>

                    <Link href="/products" className="text-blue-400">
                        View All Products →
                    </Link>
                </div>

                <div className="grid gap-6
                                sm:grid-cols-2 lg:grid-cols-3">

                    {featuredProducts.map(product => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))}

                </div>
            </section>

            <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {[
                    {
                        icon: "🚚",
                        title: "Fast Delivery",
                        text: "Quick and reliable shipping",
                    },
                    {
                        icon: "🔒",
                        title: "Secure Payments",
                        text: "Safe payment experience",
                    },
                    {
                        icon: "↩️",
                        title: "Easy Returns",
                        text: "Simple return process",
                    },
                    {
                        icon: "🎧",
                        title: "24/7 Support",
                        text: "Always ready to help",
                    },
                ].map(feature => (
                    <article
                        key={feature.title}
                        className="rounded-card border border-line
                                   bg-surface p-5"
                    >
                        <span className="text-3xl">
                            {feature.icon}
                        </span>

                        <h3 className="mt-3 font-bold">
                            {feature.title}
                        </h3>

                        <p className="mt-2 text-sm text-muted">
                            {feature.text}
                        </p>
                    </article>
                ))}
            </section>

        </div>
    );
}