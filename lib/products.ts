export interface Product {
    id: number;
    name: string;
    price: number;
    category: string;
    icon: string;
}

export const products: Product[] = [
    {
        id: 1,
        name: "MacBook Pro",
        price: 1999,
        category: "Laptop",
        icon: "💻",
    },
    {
        id: 2,
        name: "iPhone",
        price: 999,
        category: "Smartphone",
        icon: "📱",
    },
    {
        id: 3,
        name: "AirPods Pro",
        price: 249,
        category: "Audio",
        icon: "🎧",
    },
    {
        id: 4,
        name: "Smart Watch",
        price: 399,
        category: "Accessories",
        icon: "⌚",
    },
];