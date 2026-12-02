"use client";

import { useState } from "react";

export default function ThemeDemo() {
    const [isDark, setIsDark] = useState(false);

    return (
        <div className={isDark ? "dark" : ""}>
            <article
                className="
                    rounded-2xl border border-slate-200
                    bg-white p-8 text-slate-900
                    dark:border-slate-700
                    dark:bg-slate-900
                    dark:text-white
                "
            >
                <div className="flex items-center justify-between gap-3">

                    <h2 className="text-2xl font-bold">
                        Theme Example
                    </h2>

                    <button
                        type="button"
                        onClick={() => setIsDark(value => !value)}
                        className="
                            rounded-lg bg-slate-200 px-4 py-2
                            dark:bg-slate-700
                        "
                    >
                        {isDark ? "☀ Light" : "☾ Dark"}
                    </button>
                </div>

                <div className="mt-6 rounded-xl
                                bg-slate-100 p-5
                                dark:bg-slate-800">

                    <h3 className="font-bold">
                        MacBook Pro
                    </h3>

                    <p className="mt-2 text-slate-500
                                  dark:text-slate-400">
                        Powerful laptop for developers.
                    </p>

                    <p className="mt-4 text-xl font-bold">
                        $1,999
                    </p>
                </div>
            </article>
        </div>
    );
}