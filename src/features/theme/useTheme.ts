"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

const STORAGE_KEY = "gheras_theme";
const MEDIA = "(prefers-color-scheme: dark)";

function subscribe(onChange: () => void) {
    const observer = new MutationObserver(onChange);
    observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
    });
    window.addEventListener("storage", onChange);
    // Follow live OS preference changes while the user has no manual override.
    const media = window.matchMedia(MEDIA);
    media.addEventListener("change", onSystemChange);
    return () => {
        observer.disconnect();
        window.removeEventListener("storage", onChange);
        media.removeEventListener("change", onSystemChange);
    };
}

function onSystemChange(e: MediaQueryListEvent) {
    if (getStored() !== null) return;
    document.documentElement.classList.toggle("dark", e.matches);
}

function getSnapshot(): boolean {
    return document.documentElement.classList.contains("dark");
}

function getServerSnapshot(): boolean {
    return false;
}

function getStored(): "light" | "dark" | null {
    try {
        const t = localStorage.getItem(STORAGE_KEY);
        return t === "dark" || t === "light" ? t : null;
    } catch {
        return null;
    }
}

export function useTheme() {
    const dark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

    useEffect(() => {
        // Align the class with the resolved preference once on mount; the
        // pre-hydration script already did this, this is a safety net.
        const stored = getStored();
        const resolved = stored
            ? stored === "dark"
            : window.matchMedia(MEDIA).matches;
        document.documentElement.classList.toggle("dark", resolved);
    }, []);

    const apply = useCallback((next: boolean, persist: boolean) => {
        document.documentElement.classList.toggle("dark", next);
        if (persist) {
            try {
                localStorage.setItem(STORAGE_KEY, next ? "dark" : "light");
            } catch {}
        }
    }, []);

    const toggle = useCallback(() => {
        apply(!getSnapshot(), true);
    }, [apply]);

    const setDark = useCallback(
        (value: boolean) => {
            apply(value, true);
        },
        [apply]
    );

    /** Clear the manual override and follow the OS preference again. */
    const followSystem = useCallback(() => {
        try {
            localStorage.removeItem(STORAGE_KEY);
        } catch {}
        document.documentElement.classList.toggle(
            "dark",
            window.matchMedia(MEDIA).matches
        );
    }, []);

    return { dark, toggle, setDark, followSystem };
}
