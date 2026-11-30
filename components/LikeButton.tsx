"use client";

import { useState } from "react";

export default function LikeButton() {
  const [liked, setLiked] = useState(false);

  return (
    <button
      type="button"
      aria-pressed={liked}
      onClick={() => setLiked((prev) => !prev)}
      className={`rounded-lg px-4 py-2 ${liked ? "bg-red-600" : "bg-slate-700"}`}
    >
      {liked ? "liked" : "like"}
    </button>
  );
}
