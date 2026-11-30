import type { Metadata } from "next";

import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "TechStore",
  description: "Modern technology marketplace",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="mx-auto min-h-screen max-w-6xl p-6">{children}</main>
        <footer className="border-t border-slate-700 p-6 text-center">
          TechStore - All rights reserved.
        </footer>
      </body>
    </html>
  );
}
