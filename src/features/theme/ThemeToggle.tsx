"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./useTheme";

type Props = {
    /** "solid" for light surfaces, "ghost" for transparent/dark headers. */
    variant?: "solid" | "ghost";
};

export function ThemeToggle({ variant = "solid" }: Props) {
    const { dark, toggle } = useTheme();

    return (
        <button
            type="button"
            onClick={toggle}
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            aria-pressed={dark}
            className={
                variant === "ghost"
                    ? "inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur transition-colors duration-300 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)]"
                    : "inline-flex h-9 w-9 items-center justify-center rounded-full border border-divider bg-surface-card text-secondary transition-colors hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)]"
            }
        >
            {dark ? <Sun size={16} aria-hidden /> : <Moon size={16} aria-hidden />}
        </button>
    );
}
