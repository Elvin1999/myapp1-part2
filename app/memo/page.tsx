import { connection } from "next/server";
import { getUser } from "@/lib/memoization";

async function Profile() {
    const user = await getUser(1);

    return <p>Profile: {user.name}</p>;
}

async function Header() {
    const user = await getUser(1);

    return <p>Welcome: {user.name}</p>;
}

export default async function Page() {
    await connection();

    return (
        <div>
            <Header />
            <Profile />
        </div>
    );
}