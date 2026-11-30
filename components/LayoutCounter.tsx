"use client";

import { useState } from "react";

export default function LayoutCounter() {
  const [count, setCount] = useState(0);

  return (
    <div className="mt-6 rounded-xl bg-slate-700 p-4">
      <p>Layout Counter: {count}</p>

      <button
        onClick={() => setCount(count + 1)}
        className="mt-3 rounded-lg bg-blue-600 px-4 py-2"
      >
        Increment
      </button>
    </div>
  );
}
