"use client";

import { Mars, Venus } from "lucide-react";
import { useGenderMode } from "./useGenderMode";

type Props = {
    /** "solid" for light surfaces, "ghost" for transparent/dark headers. */
    variant?: "solid" | "ghost";
};

export function GenderModeToggle({ variant = "solid" }: Props) {
    const { gender, toggleGender } = useGenderMode();
    const isMale = gender === "male";

    return (
        <button
            type="button"
            onClick={toggleGender}
            aria-label={isMale ? "التبديل إلى الوضع النسائي" : "التبديل إلى الوضع الرجالي"}
            aria-pressed={isMale}
            className={
                variant === "ghost"
                    ? "inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur transition-colors duration-300 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)]"
                    : "inline-flex h-9 w-9 items-center justify-center rounded-full border border-divider bg-surface-card text-secondary transition-colors hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring-brand)]"
            }
        >
            {isMale ? <Venus size={16} aria-hidden /> : <Mars size={16} aria-hidden />}
        </button>
    );
}
