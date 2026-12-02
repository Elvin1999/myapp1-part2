import type { Metadata } from "next";
import type { ReactNode } from "react";

import { Geist } from "next/font/google";

import Navbar from "@/components/Navbar";
import Container from "@/components/ui/Container";

import "./globals.css";
import ThemeDemo from "@/components/ThemeDemo";

const geist = Geist({
    subsets: ["latin"],
    display: "swap",
    variable: "--font-geist",
});

export const metadata: Metadata = {
    title: "TechStore",
    description: "Modern technology marketplace",
};

export default function RootLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <html lang="en" className={geist.variable}>
            <body className="flex min-h-screen flex-col font-sans">

                <Navbar />

                {/* <ThemeDemo /> */}

                <main className="flex-1 py-8">
                    <Container>
                        {children}
                    </Container>
                </main>

                <footer className="border-t border-line py-8">
                    <Container>
                        <div className="flex flex-wrap
                                        items-center justify-between
                                        gap-4 text-sm text-muted">

                            <p>TechStore © 2026</p>

                            <p>Built with Next.js & React</p>
                        </div>
                    </Container>
                </footer>

            </body>
        </html>
    );
}