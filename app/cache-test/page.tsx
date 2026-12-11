import { connection } from "next/server";

interface ClockResponse {
    time: string;
    requestId: string;
}

const url = `${process.env.APP_URL}/api/clock`;

async function getClock(
    mode: "cached" | "fresh" | "revalidate"
): Promise<ClockResponse> {
    const options =
        mode === "cached"
            ? { cache: "force-cache" as const }
            : mode === "fresh"
                ? { cache: "no-store" as const }
                : { next: { revalidate: 15 } };

    const response = await fetch(
        `${url}?mode=${mode}`,
        options
    );

    if (!response.ok) {
        throw new Error("Clock API failed");
    }

    return response.json();
}

export default async function CacheTestPage() {
    await connection();

    const [cached, fresh, revalidated] =
        await Promise.all([
            getClock("cached"),
            getClock("fresh"),
            getClock("revalidate"),
        ]);

    const cards = [
        {
            title: "Force Cache",
            description: "Persistent cached data",
            data: cached,
        },
        {
            title: "No Store",
            description: "Fresh data on every request",
            data: fresh,
        },
        {
            title: "Revalidate",
            description: "Revalidate after 15 seconds",
            data: revalidated,
        },
    ];

    return (
        <section className="space-y-8">
            <h1 className="text-4xl font-bold">
                Cache Dashboard
            </h1>

            <div className="grid gap-5 lg:grid-cols-3">
                {cards.map(card => (
                    <article
                        key={card.title}
                        className="space-y-4 rounded-xl
                                   bg-slate-800 p-6"
                    >
                        <h2 className="text-2xl font-bold">
                            {card.title}
                        </h2>

                        <p className="text-slate-400">
                            {card.description}
                        </p>

                        <p className="text-xl text-blue-400">
                            {card.data.time}
                        </p>

                        <p className="break-all text-sm">
                            ID: {card.data.requestId}
                        </p>
                    </article>
                ))}
            </div>
        </section>
    );
}