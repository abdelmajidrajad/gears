"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import { onStorageWrite } from "@/src/lib/storageEvents";

const THEME_STORAGE_KEY = "gheras_theme";
const MEDIA = "(prefers-color-scheme: dark)";

function subscribe(onChange: () => void) {
    const observer = new MutationObserver(onChange);
    observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"],
    });
    window.addEventListener("storage", onChange);
    // Same-tab writes: observed via the shared, idempotent storage-write
    // registry (never patch/restore per subscriber — that silently breaks
    // other subscribers when one of them unmounts).
    const offWrite = onStorageWrite((key) => {
        if (key === THEME_STORAGE_KEY) {
            onChange();
        }
    });
    const media = window.matchMedia(MEDIA);
    media.addEventListener("change", onSystemChange);
    return () => {
        observer.disconnect();
        window.removeEventListener("storage", onChange);
        offWrite();
        media.removeEventListener("change", onSystemChange);
    };
}

function onSystemChange(e: MediaQueryListEvent) {
    if (getThemeStored() !== null) return;
    document.documentElement.classList.toggle("dark", e.matches);
}

function getThemeStored(): "light" | "dark" | null {
    try {
        const t = localStorage.getItem(THEME_STORAGE_KEY);
        return t === "dark" || t === "light" ? t : null;
    } catch {
        return null;
    }
}

export function getSnapshot(): boolean {
    return document.documentElement.classList.contains("dark");
}

export function getServerSnapshot(): boolean {
    return false;
}

function applyTheme(dark: boolean, persist: boolean) {
    document.documentElement.classList.toggle("dark", dark);
    if (persist) {
        try {
            localStorage.setItem(THEME_STORAGE_KEY, dark ? "dark" : "light");
        } catch {}
    }
}

export function useThemeMode() {
    const dark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

    useEffect(() => {
        const storedTheme = getThemeStored();
        const resolvedDark = storedTheme
            ? storedTheme === "dark"
            : window.matchMedia(MEDIA).matches;
        document.documentElement.classList.toggle("dark", resolvedDark);
    }, []);

    const setDark = useCallback((value: boolean, persist = true) => {
        applyTheme(value, persist);
    }, []);

    return { dark, setDark };
}