"use client";

import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();

  return (
    <button
      className="rounded-lg bg-slate-700 px-4 py-2"
      onClick={() => router.back()}
    >
      + Go Back
    </button>
  );
}
