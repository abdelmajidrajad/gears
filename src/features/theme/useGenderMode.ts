"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import { onStorageWrite } from "@/src/lib/storageEvents";

const GENDER_STORAGE_KEY = "gheras_gender";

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
        if (key === GENDER_STORAGE_KEY) {
            onChange();
        }
    });
    return () => {
        observer.disconnect();
        window.removeEventListener("storage", onChange);
        offWrite();
    };
}

function getGenderStored(): "female" | "male" | null {
    try {
        const g = localStorage.getItem(GENDER_STORAGE_KEY);
        return g === "female" || g === "male" ? g : null;
    } catch {
        return null;
    }
}

export function getSnapshot(): "female" | "male" {
    return document.documentElement.classList.contains("male") ? "male" : "female";
}

export function getServerSnapshot(): "female" | "male" {
    return "female";
}

function applyGender(gender: "female" | "male", persist: boolean) {
    document.documentElement.classList.toggle("male", gender === "male");
    if (persist) {
        try {
            localStorage.setItem(GENDER_STORAGE_KEY, gender);
        } catch {}
    }
}

export function useGenderMode() {
    const gender = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

    useEffect(() => {
        const stored = getGenderStored();
        if (stored) {
            applyGender(stored, false);
        }
    }, []);

    const setGender = useCallback((g: "female" | "male", persist = true) => {
        applyGender(g, persist);
    }, []);

    const toggleGender = useCallback(() => {
        applyGender(getSnapshot() === "female" ? "male" : "female", true);
    }, []);

    return { gender, setGender, toggleGender };
}
